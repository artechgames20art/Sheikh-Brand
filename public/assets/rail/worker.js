// Rail asset worker: fetches each sheet, decodes via createImageBitmap,
// draws to an OffscreenCanvas at the requested on-screen height x dpr,
// and transfers the bitmap back. Nothing decodes on the main thread.
self.onmessage = async (e) => {
  const tasks = e.data;
  for (const t of tasks) {
    try {
      const res = await fetch(t.url);
      const blob = await res.blob();
      let bmp = await createImageBitmap(blob);
      const scale = t.dpr;
      const ch = Math.max(1, Math.round(t.h * scale));
      const cw = Math.max(1, Math.round(ch * (bmp.width / bmp.height)));
      let out = bmp;
      if (self.OffscreenCanvas) {
        try {
          const c = new OffscreenCanvas(cw, ch);
          c.getContext('2d').drawImage(bmp, 0, 0, cw, ch);
          out = await c.transferToBitmap();
          bmp.close();
        } catch (err) { /* keep original bitmap */ }
      }
      self.postMessage({ id: t.id, bitmap: out, w: cw, h: ch }, [out]);
    } catch (err) {
      self.postMessage({ id: t.id, error: String(err) });
    }
  }
};

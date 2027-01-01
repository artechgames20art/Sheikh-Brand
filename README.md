# SHEIKH BRAND — Premium Clothing | Wear Your Style

A fresh, luxury black & gold storefront for **SHEIKH BRAND** — a premium clothing & lifestyle label.
The launch collection is the **RLX Quartz Watch** (Rs. 2,499, was Rs. 3,499) with Cash on Delivery across Pakistan.

## What's inside

- Hero with the Sheikh Brand crest and launch watch
- Shop by Category — Watches, Clothing, Accessories, New Arrivals
- Featured product with colour variants (Blush Rose / Midnight Black / Crimson Red)
- Launch collection product grid with Add to Cart / Buy Now
- Working cart drawer with quantities, totals and checkout form
- WhatsApp order flow — checkout composes the order message and opens WhatsApp
- Launch offer band, Why Sheikh Brand, FAQ, footer

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start
```

## WhatsApp number (Vercel)

Set this environment variable in **Vercel → Settings → Environment Variables**:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=923700568670
```

The site currently defaults to **923700568670** (+92 370 0568670), so WhatsApp orders work out of the box. Change the variable to override it.

## Images

Product photography lives in `public/images/`:

- `logo.jpg` — Sheikh Brand crest
- `watch-blush.jpg`, `watch-black.jpg`, `watch-red.jpg` — RLX Quartz Watch colours

To add new products, drop images in `public/images/` and extend the `PRODUCTS` list in `app/page.jsx`.

---

© SHEIKH BRAND. Your Style, Our Identity.

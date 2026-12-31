'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Watch3DProps {
  dialColor?: string;
  goldColor?: string;
  strapColor?: string;
  className?: string;
  autoRotate?: boolean;
  interactive?: boolean;
}

interface WatchConfig {
  dial: THREE.Color;
  gold: THREE.Color;
  strap: THREE.Color;
}

/** Procedural luxury watch rendered with Three.js — drag to rotate, auto-rotates. */
export function Watch3D({
  dialColor = '#1d1a15',
  goldColor = '#c9a15e',
  strapColor = '#513f24',
  className = '',
  autoRotate = true,
  interactive = true,
}: Watch3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<{
    renderer?: THREE.WebGLRenderer;
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    controls?: OrbitControls;
    watch?: THREE.Group;
    raf?: number;
    visible?: boolean;
    idleTimer?: number;
  }>({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cfg: WatchConfig = {
      dial: new THREE.Color(dialColor),
      gold: new THREE.Color(goldColor),
      strap: new THREE.Color(strapColor),
    };

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = interactive ? 'grab' : 'default';

    // environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 7);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffd9a0, 0.7);
    fill.position.set(-6, -2, 4);
    scene.add(fill);
    const goldRim1 = new THREE.PointLight(0xffc76a, 28, 24);
    goldRim1.position.set(-4, 3, -3);
    scene.add(goldRim1);
    const goldRim2 = new THREE.PointLight(0xffd9a0, 18, 24);
    goldRim2.position.set(4, -3, 2);
    scene.add(goldRim2);

    /* ------------------------------ watch build ---------------------------- */
    const watch = new THREE.Group();

    const goldMat = new THREE.MeshStandardMaterial({
      color: cfg.gold,
      metalness: 1,
      roughness: 0.22,
    });
    const dialMat = new THREE.MeshStandardMaterial({
      color: cfg.dial,
      metalness: 0.25,
      roughness: 0.42,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.04,
      transparent: true,
      opacity: 0.16,
    });
    const strapMat = new THREE.MeshStandardMaterial({
      color: cfg.strap,
      metalness: 0.05,
      roughness: 0.75,
    });

    // case
    const caseMesh = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.34, 64), goldMat);
    caseMesh.rotation.x = Math.PI / 2;
    watch.add(caseMesh);

    // bezel ring
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.075, 24, 80), goldMat);
    bezel.position.z = 0.15;
    watch.add(bezel);

    // case back ring
    const caseBack = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.06, 20, 64), goldMat);
    caseBack.position.z = -0.16;
    watch.add(caseBack);

    // dial
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.92, 64), dialMat);
    dial.position.z = 0.168;
    watch.add(dial);

    // sub-dial ring (decorative)
    const subRing = new THREE.Mesh(
      new THREE.RingGeometry(0.38, 0.42, 48),
      new THREE.MeshStandardMaterial({ color: cfg.gold, metalness: 0.9, roughness: 0.35 })
    );
    subRing.position.z = 0.172;
    watch.add(subRing);

    // hour markers
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const marker = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, i % 3 === 0 ? 0.18 : 0.11, 0.03),
        goldMat
      );
      marker.position.set(Math.cos(angle) * 0.74, Math.sin(angle) * 0.74, 0.182);
      marker.rotation.z = angle + Math.PI / 2;
      watch.add(marker);
    }

    // hands — fixed artistic positions (sweep not required)
    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.42, 0.028), goldMat);
    hourHand.position.set(0, 0.2, 0.19);
    hourHand.rotation.z = 0.7;
    watch.add(hourHand);

    const minuteHand = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.64, 0.028), goldMat);
    minuteHand.position.set(0, 0.3, 0.192);
    minuteHand.rotation.z = -1.4;
    watch.add(minuteHand);

    const secondHand = new THREE.Mesh(
      new THREE.BoxGeometry(0.016, 0.7, 0.024),
      new THREE.MeshStandardMaterial({ color: 0xff7a45, metalness: 0.6, roughness: 0.3 })
    );
    secondHand.position.set(-0.06, 0.26, 0.194);
    secondHand.rotation.z = 2.2;
    watch.add(secondHand);

    const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 20), goldMat);
    centerCap.rotation.x = Math.PI / 2;
    centerCap.position.z = 0.2;
    watch.add(centerCap);

    // crown
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 24), goldMat);
    crown.rotation.z = Math.PI / 2;
    crown.position.set(1.16, 0.05, 0);
    watch.add(crown);

    // lugs
    for (const sx of [-0.52, 0.52]) {
      for (const sy of [1.02, -1.02]) {
        const lug = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.2), goldMat);
        lug.position.set(sx, sy + (sy > 0 ? 0.1 : -0.1), 0);
        watch.add(lug);
      }
    }

    // strap — curved torus arcs (leather)
    const strapGeo = new THREE.TorusGeometry(0.95, 0.15, 16, 40, Math.PI * 0.55);
    const topStrap = new THREE.Mesh(strapGeo, strapMat);
    topStrap.rotation.x = Math.PI / 2;
    topStrap.position.set(0, 1.72, -0.06);
    topStrap.rotation.z = Math.PI * 0.52;
    watch.add(topStrap);

    const bottomStrap = new THREE.Mesh(strapGeo, strapMat);
    bottomStrap.rotation.x = Math.PI / 2;
    bottomStrap.position.set(0, -1.72, -0.06);
    bottomStrap.rotation.z = -Math.PI * 0.52;
    watch.add(bottomStrap);

    watch.rotation.y = -0.5;
    watch.position.y = -0.15;
    scene.add(watch);

    /* -------------------------------- controls ----------------------------- */
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI - 0.18;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.9;
    controls.target.set(0, 0, 0);

    if (interactive) {
      const el = controls.domElement;
      controls.addEventListener('start', () => {
        controls.autoRotate = false;
        if (el) el.style.cursor = 'grabbing';
        window.clearTimeout(stateRef.current.idleTimer);
      });
      controls.addEventListener('end', () => {
        if (el) el.style.cursor = 'grab';
        stateRef.current.idleTimer = window.setTimeout(() => {
          controls.autoRotate = true;
        }, 2600);
      });
    }

    stateRef.current = { renderer, scene, camera, controls, watch, visible: true };

    // pause rendering when offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        stateRef.current.visible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const clock = new THREE.Clock();
    const render = () => {
      const dt = clock.getDelta();
      const t = clock.elapsedTime;
      if (stateRef.current.visible) {
        watch.position.y = -0.15 + Math.sin(t * 0.7) * 0.06;
        controls.update();
        renderer.render(scene, camera);
      }
      requestAnimationFrame(render);
    };
    render();

    return () => {
      observer.disconnect();
      ro.disconnect();
      cancelAnimationFrame(stateRef.current.raf ?? 0);
      window.clearTimeout(stateRef.current.idleTimer);
      controls.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
      });
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [dialColor, goldColor, strapColor, autoRotate, interactive]);

  return <div ref={containerRef} className={`relative h-full w-full ${className}`} />;
}

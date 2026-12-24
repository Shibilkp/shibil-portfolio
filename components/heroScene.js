import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* A phone that follows the pointer and flips over to show the next app,
   with one icon per app circling around it. Everything is drawn in code. */

const W = 2, H = 4.2, R = 0.36;
const looks = [
  { ground: "#fff3ec", app: "#8a4626" },
  { ground: "#eef6ff", app: "#1a5fc4" },
  { ground: "#fff0f3", app: "#c22f55" },
  { ground: "#edfaf4", app: "#0d6e58" },
];
const iconColours = ["#f6b08a", "#a9d3ff", "#ffc1cb", "#a5e3c9"];

function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

function slab(w, h, r, depth, bevel) {
  const g = new THREE.ExtrudeGeometry(roundRect(w - bevel * 2, h - bevel * 2, r), {
    depth: depth - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 20,
  });
  g.center();
  return g;
}

// A flat rounded face whose picture fills it edge to edge.
function face(w, h, r) {
  const g = new THREE.ShapeGeometry(roundRect(w, h, r), 20);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

function glyph(c, i, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 0.16; c.lineCap = c.lineJoin = "round";
  c.beginPath();
  if (i === 0) { c.arc(0, -0.08, 0.36, Math.PI * 0.72, Math.PI * 2.28); c.stroke(); }
  if (i === 1) { c.moveTo(-0.46, 0.34); c.lineTo(0, -0.42); c.lineTo(0.46, 0.34); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 0.34); c.stroke(); }
  if (i === 2) { c.moveTo(-0.24, 0); c.lineTo(0.24, 0); c.moveTo(-0.28, -0.26); c.lineTo(-0.28, 0.26); c.moveTo(0.28, -0.26); c.lineTo(0.28, 0.26); c.moveTo(-0.48, -0.12); c.lineTo(-0.48, 0.12); c.moveTo(0.48, -0.12); c.lineTo(0.48, 0.12); c.stroke(); }
  if (i === 3) { c.moveTo(-0.3, -0.02); c.lineTo(-0.3, -0.32); c.lineTo(0.3, -0.32); c.lineTo(0.3, -0.02); c.moveTo(-0.46, -0.04); c.lineTo(-0.46, 0.24); c.lineTo(0.46, 0.24); c.lineTo(0.46, -0.04); c.moveTo(-0.32, 0.24); c.lineTo(-0.32, 0.4); c.moveTo(0.32, 0.24); c.lineTo(0.32, 0.4); c.stroke(); }
  c.restore();
}

function texture(w, h, draw) {
  const el = document.createElement("canvas");
  el.width = w; el.height = h;
  draw(el.getContext("2d"));
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function screenTexture(i, name, font) {
  const { ground, app } = looks[i];
  return texture(560, 1200, (c) => {
    const box = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
    c.fillStyle = ground; c.fillRect(0, 0, 560, 1200);
    box(200, 28, 160, 44, 22, "#0c0f1a");
    c.fillStyle = app; c.font = `800 64px ${font}`; c.fillText(name, 44, 172);
    if (i === 0) {
      ["", "", ""].forEach((_, k) => box(44 + k * 162, 212, 148, 62, 18, k ? "#fff" : app));
      box(44, 304, 472, 470, 32, "#fff");
      [0.4, 0.65, 0.5, 0.82, 0.6, 0.95, 0.72].forEach((v, k) => box(76 + k * 60, 742 - v * 390, 42, v * 390, 10, k % 2 ? "#d9ab95" : app));
      [0, 1].forEach((k) => { box(44, 804 + k * 164, 472, 140, 28, "#fff"); c.strokeStyle = app; glyph(c, 0, 112, 878 + k * 164, 76); box(180, 846 + k * 164, 190, 20, 10, "#5d3c2c"); box(180, 884 + k * 164, 120, 16, 8, "#dcc4b8"); });
    }
    if (i === 1) {
      box(44, 212, 472, 480, 36, "#f7b267"); c.save(); c.beginPath(); c.roundRect(44, 212, 472, 480, 36); c.clip();
      c.fillStyle = "#fff1c9"; c.beginPath(); c.arc(380, 350, 62, 0, 7); c.fill();
      c.fillStyle = "#e07a4b"; c.beginPath(); c.moveTo(0, 560); c.quadraticCurveTo(200, 410, 330, 540); c.quadraticCurveTo(440, 610, 560, 500); c.lineTo(560, 700); c.lineTo(0, 700); c.fill();
      c.fillStyle = "#b8502f"; c.beginPath(); c.moveTo(0, 640); c.quadraticCurveTo(280, 560, 560, 630); c.lineTo(560, 700); c.lineTo(0, 700); c.fill(); c.restore();
      box(44, 736, 330, 32, 16, "#17375f"); box(44, 790, 420, 20, 10, "#bcd0e8"); box(44, 826, 360, 20, 10, "#bcd0e8");
      box(44, 900, 472, 96, 26, "#fff"); box(80, 938, 130, 20, 10, "#17375f"); box(44, 1040, 472, 108, 30, app); box(200, 1082, 160, 24, 12, "#fff");
    }
    if (i === 2) {
      c.lineWidth = 46; c.lineCap = "round"; c.strokeStyle = "#f3d3db"; c.beginPath(); c.arc(280, 420, 158, 0, 7); c.stroke();
      c.strokeStyle = app; c.beginPath(); c.arc(280, 420, 158, -Math.PI / 2, Math.PI); c.stroke();
      c.fillStyle = "#4d0d22"; c.textAlign = "center"; c.font = `800 82px ${font}`; c.fillText("75%", 280, 450); c.textAlign = "left";
      [0, 1, 2, 3].forEach((k) => { const y = 648 + k * 130; box(44, y, 472, 108, 28, "#fff"); c.beginPath(); c.arc(102, y + 54, 24, 0, 7); c.lineWidth = 5; c.strokeStyle = k < 3 ? app : "#d8b9c1"; c.stroke(); if (k < 3) { c.fillStyle = app; c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 7; c.beginPath(); c.moveTo(91, y + 55); c.lineTo(99, y + 64); c.lineTo(114, y + 45); c.stroke(); } box(152, y + 32, 190, 20, 10, "#6b2f42"); box(152, y + 64, 120, 14, 7, "#e6c9d0"); });
    }
    if (i === 3) {
      box(44, 212, 472, 76, 24, "#dcefe7"); box(76, 242, 180, 18, 9, "#8fb5a6");
      const fill = ["#c97a4b", "#3f82ad", "#e3ac2f", "#8b5fbf"];
      [0, 1, 2, 3].forEach((k) => { const x = 44 + (k % 2) * 244, y = 320 + (k >> 1) * 320; box(x, y, 228, 296, 30, "#fff"); c.strokeStyle = fill[k]; glyph(c, 3, x + 114, y + 118, 136 - k * 8); box(x + 28, y + 220, 120, 20, 10, "#1f5145"); box(x + 28, y + 252, 80, 14, 7, "#b9d6cb"); });
      box(44, 1000, 472, 108, 30, app); box(200, 1042, 160, 24, 12, "#fff");
    }
  });
}

export function createScene(canvas, { names, still, onChange }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight("#ffffff", 1.5);
  key.position.set(3, 5, 6);
  scene.add(key);

  const font = getComputedStyle(document.body).fontFamily;
  const screens = names.map((n, i) => screenTexture(i, n, font));

  const phone = new THREE.Group();
  const body = new THREE.MeshPhysicalMaterial({ color: "#ffbf1f", roughness: 0.32, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.2 });
  const dark = new THREE.MeshStandardMaterial({ color: "#0c0f1a", roughness: 0.25 });
  phone.add(new THREE.Mesh(slab(W, H, R, 0.3, 0.07), body));
  const rim = new THREE.Mesh(face(W - 0.13, H - 0.13, R), dark); rim.position.z = 0.152;
  const glass = new THREE.MeshBasicMaterial({ map: screens[0], toneMapped: false });
  const screen = new THREE.Mesh(face(W - 0.24, H - 0.24, R - 0.05), glass); screen.position.z = 0.157;
  phone.add(rim, screen);
  const bump = new THREE.Mesh(slab(0.92, 0.92, 0.22, 0.14, 0.04), body); bump.position.set(0.42, 1.5, -0.19);
  phone.add(bump);
  const lensShape = new THREE.CylinderGeometry(0.17, 0.17, 0.1, 40).rotateX(Math.PI / 2);
  [[0.22, 1.7], [0.62, 1.7], [0.22, 1.3]].forEach(([x, y]) => { const l = new THREE.Mesh(lensShape, dark); l.position.set(x, y, -0.27); phone.add(l); });
  const button = new THREE.Mesh(slab(0.07, 0.6, 0.02, 0.1, 0.012), body); button.position.set(W / 2 + 0.015, 0.7, 0); phone.add(button);
  scene.add(phone);

  // Orbit: a thin ring, and an icon for each app riding on it.
  const orbit = new THREE.Group();
  orbit.rotation.set(0.42, 0, -0.3);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.012, 8, 160).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 }));
  orbit.add(ring);
  const iconShape = slab(0.72, 0.72, 0.17, 0.2, 0.05), iconFace = face(0.6, 0.6, 0.13);
  const icons = names.map((_, i) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(iconShape, new THREE.MeshPhysicalMaterial({ color: iconColours[i], roughness: 0.35, clearcoat: 0.8 })));
    const t = texture(256, 256, (c) => { c.strokeStyle = looks[i].app; glyph(c, i, 128, 128, 190); });
    const f = new THREE.Mesh(iconFace, new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
    f.position.z = 0.105; g.add(f);
    const b = f.clone(); b.rotation.y = Math.PI; b.position.z = -0.105; g.add(b);
    orbit.add(g);
    return g;
  });
  scene.add(orbit);

  let paused = still, visible = true, frame = 0, last = 0, time = 0, wait = 0, flip = -1, shown = 0, spin = 0;
  const aim = { x: 0, y: 0 }, at = { x: 0, y: 0 };

  const swap = () => {
    shown = (shown + 1) % names.length;
    glass.map = screens[shown];
    onChange(shown);
  };

  function pose() {
    phone.rotation.set(at.y * 0.32 + Math.sin(time * 0.7) * 0.04, -0.42 + at.x * 0.6 + Math.sin(time * 0.5) * 0.12 + spin, 0.12);
    phone.position.y = Math.sin(time * 0.9) * 0.08;
    icons.forEach((g, i) => {
      const a = time * 0.35 + (i / icons.length) * Math.PI * 2 + 0.5;
      g.position.set(Math.cos(a) * 2.35, 0, Math.sin(a) * 2.35);
      // Undo the tilt of the orbit so the icons stay facing forwards.
      g.quaternion.copy(orbit.quaternion).invert();
      g.rotateY(Math.sin(time * 0.8 + i) * 0.45);
    });
    renderer.render(scene, camera);
  }

  function tick(now) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!paused) { time += dt; wait += dt; if (wait > 4.5 && flip < 0) flip = 0; }
    at.x += (aim.x - at.x) * Math.min(1, dt * 5);
    at.y += (aim.y - at.y) * Math.min(1, dt * 5);
    if (flip >= 0) {
      const before = flip;
      flip += dt / 1.15;
      if (before < 0.5 && flip >= 0.5) swap();
      const e = Math.min(1, flip);
      spin = (e < 0.5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2) * Math.PI * 2;
      if (flip >= 1) { flip = -1; spin = 0; wait = 0; }
    }
    pose();
    if (visible && (!paused || flip >= 0)) ask();
  }
  function ask() { frame ||= requestAnimationFrame(tick); }

  const move = (e) => {
    if (e.pointerType === "touch" || still) return;
    aim.x = (e.clientX / innerWidth) * 2 - 1;
    aim.y = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("pointermove", move, { passive: true });

  const size = new ResizeObserver(() => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Step back far enough for the orbit to fit, whatever the shape of the panel.
    camera.position.z = Math.max(10.6, 10 / camera.aspect);
    camera.updateProjectionMatrix();
    pose();
  });
  size.observe(canvas);
  const sight = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); ask(); } });
  sight.observe(canvas);

  return {
    next() {
      if (flip >= 0) return;
      if (still) { swap(); pose(); return; }
      flip = 0; last = performance.now(); ask();
    },
    setPaused(v) { paused = v; last = performance.now(); ask(); },
    dispose() {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      size.disconnect(); sight.disconnect();
      scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
      screens.forEach((t) => t.dispose());
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}

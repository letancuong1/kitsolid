// Trình xem 3D của cụm Ariadne. Chỉ tải khi người xem bấm mở.
import * as K from './three-kit.js';

const BASE = '/assets/3d/';
const still = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

async function load() {
  const get = async (f) => { const r = await fetch(BASE + f); if (!r.ok) throw new Error(f + ' ' + r.status); return r; };
  const [meta, mesh, edge] = await Promise.all([get('meta.json').then((r) => r.json()), get('mesh.bin').then((r) => r.arrayBuffer()), get('edges.bin').then((r) => r.arrayBuffer())]);
  const a = K.gunzip(new Uint8Array(mesh)), c = K.gunzip(new Uint8Array(edge)).slice().buffer;
  const read = (p, n, cb) => { for (let j = 0; j < n; j++) { let b, v = 0, m = 1; do { b = a[p++]; v += (b & 127) * m; m *= 128; } while (b & 128); cb(v, j); } };
  const geos = meta.geos.map((t) => t.g.map((N) => {
    const X = new Float32Array(3 * N.vn), J = new Uint32Array(N.in), o = [0, 0, 0]; let hi = 0;
    read(N.vo, X.length, (v, k) => { const i = k % 3; o[i] += v % 2 ? -(v + 1) / 2 : v / 2; X[k] = t.bb[i] + o[i] * t.st; });
    read(N.io, J.length, (v, k) => { J[k] = v ? hi - v : hi++; });
    const g = new K.BufferGeometry(); g.setAttribute('position', new K.BufferAttribute(X, 3)); g.setIndex(new K.BufferAttribute(J, 1)); g.computeVertexNormals();
    let e = null; if (N.edges) { e = new K.BufferGeometry(); e.setAttribute('position', new K.BufferAttribute(new Float32Array(c, N.edges[0] * 4, N.edges[1]), 3)); }
    return { g, e, c: N.c };
  }));
  return { meta, geos };
}

const matrix = (m) => new K.Matrix4().set(m[0], m[3], m[6], m[9] + 1056, m[1], m[4], m[7], m[10] - 1468, m[2], m[5], m[8], m[11] + 283, 0, 0, 0, 1);

export async function createViewer() {
  const { meta, geos } = await load();
  const r = new K.WebGLRenderer({ alpha: true, antialias: true });
  const scene = new K.Scene(), root = new K.Group(), cam = new K.OrthographicCamera(-1, 1, 1, -1, 1, 2e4); scene.add(root);
  const env = new K.RoomEnvironment(), pm = new K.PMREMGenerator(r);
  scene.environment = pm.fromScene(env, .03).texture; scene.environmentIntensity = .95; pm.dispose(); env.dispose();
  for (const [x, y, z, i, c] of [[5, 8, -3, 1.9, 0xfff8ee], [-3, 3, 4, 1.7, 0xe6eefc], [1, 1, 5, 1, 0xffffff]]) { const l = new K.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l); }
  const yellow = new K.Color(0xf2c91b), teal = new K.Color(0x26d6ad);
  const mats = meta.colors.map(([R, G, B], j) => new K.MeshStandardMaterial({ color: j === 2 ? yellow.clone() : new K.Color().setRGB(R, G, B, K.SRGBColorSpace), roughness: .46, metalness: j === 2 ? .1 : .35, side: K.DoubleSide }));
  const ink = new K.LineBasicMaterial({ color: 0x1b2b23, transparent: true, opacity: .42, depthWrite: false });
  const tops = new Map(), lines = [];
  for (const p of meta.parts) {
    let g = tops.get(p.top); if (!g) { g = new K.Group(); root.add(g); tops.set(p.top, g); }
    const M = matrix(p.m);
    for (const q of geos[p.g]) {
      const m = new K.Mesh(q.g, mats[p.c ?? q.c] || mats[0]); m.applyMatrix4(M); m.matrixAutoUpdate = false; m.updateMatrix(); g.add(m);
      if (q.e) { const l = new K.LineSegments(q.e, ink); m.add(l); lines.push(l); }
    }
  }
  const has = (a, t) => a.includes(t);
  const groups = [...tops].map(([t, g]) => {
    const v = new K.Box3().setFromObject(g).getCenter(new K.Vector3()).multiply(new K.Vector3(.66, .54, .52));
    if (has([29, 32], t)) v.set(110, -70, t === 29 ? 365 : -365);
    if (has([5, 64], t)) v.set(60, 60, t === 64 ? 320 : -320);
    if (has([70, 71, 26, 1, 9, 12, 19, 23, 66], t)) v.y += 215;
    if (has([3, 4, 13, 14, 17, 22, 28, 31, 39, 40, 41, 43, 44, 48, 49, 51, 52, 53], t)) v.x -= 300;
    return { g, v };
  });

  let host = null, yaw = 0, tilt = 0, zoom = 1, ex = 0, goal = 0, raf = 0, drag = null, ro = null;
  const canvas = r.domElement;
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function draw() {
    raf = 0; if (!host?.isConnected) return;
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    ex = still.matches ? goal : ex + (goal - ex) * .16; if (Math.abs(goal - ex) < .002) ex = goal;
    for (const { g, v } of groups) g.position.copy(v).multiplyScalar(ex);
    const moving = drag || ex !== goal; for (const l of lines) l.visible = !moving;
    const dpr = Math.min(devicePixelRatio, moving ? 1.25 : 2, Math.sqrt(3.2e6 / (w * h)));
    r.setPixelRatio(dpr); r.setSize(w, h, false);
    const span = Math.max(1500 + 800 * ex, (1900 + 860 * ex) * h / w) / zoom, a = -.48 + yaw;
    cam.left = -span * w / h / 2; cam.right = -cam.left; cam.top = span / 2; cam.bottom = -cam.top;
    cam.position.set(Math.cos(a), .38 + tilt, Math.sin(a)).multiplyScalar(5500); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    r.render(scene, cam);
    if (ex !== goal) ask();
  }
  const api = {
    canvas,
    mount(el) {
      host = el; el.append(canvas);
      el.onpointerdown = (e) => { if (e.button || e.target.closest('button')) return; drag = e; el.setPointerCapture(e.pointerId); };
      el.onpointermove = (e) => { if (!drag) return; yaw -= (e.clientX - drag.clientX) * .009; tilt = clamp(tilt + (e.clientY - drag.clientY) * .004, -.7, 1.4); drag = e; ask(); };
      el.onlostpointercapture = () => { drag = null; ask(); };
      el.onkeydown = (e) => { const k = { ArrowLeft: [-.18, 0], ArrowRight: [.18, 0], ArrowUp: [0, .12], ArrowDown: [0, -.12] }[e.key]; if (!k || e.target !== el) return; e.preventDefault(); e.stopPropagation(); yaw += k[0]; tilt = clamp(tilt + k[1], -.7, 1.4); ask(); };
      ro?.disconnect(); ro = new ResizeObserver(ask); ro.observe(el); ask();
    },
    explode(v, now) { goal = v; if (now) ex = v; ask(); },
    zoom(f) { zoom = clamp(zoom * f, .6, 4); ask(); },
    reset() { yaw = tilt = 0; zoom = 1; ask(); },
    paint(on) { mats[2]?.color.copy(on ? teal : yellow); ask(); },
  };
  return api;
}

import HL from "./kernel";

/**
 * Desk: a laptop beside a tray of files, both answering as one field. Over the
 * keyboard the keys sink by their distance to the pointer and each new key types
 * a mark on the screen. Over the tray the files riffle: the one under the pointer
 * rises and the others lean away. The slider is the reach, in key widths.
 */
const {
  Cam, clamp, facing, fillet, fit, hull, open, poly, prism, proj, rad, ringAt, rings, rrect, run, seg,
  unproj, spring, stepS, mk, pointer, put, register, disposer, solid,
} = HL;

// laptop: deck DW × DD, keys in COLS × ROWS, lid standing on the back edge
const DW = 96, DD = 72, DH = 5, COLS = 10, ROWS = 4, KP = 8.8, KX = 4, KY = 8, KH = 5, LH = 62, TILT = 14;
// tray of files to its right
const FX = 136, FW = 50, FY = 0, G = 10, N = 7, FH = 36, WH = 18, REST = -12;
const TOPZ = FH * 0.95;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.66);
  fit(C, [[-4, -LH * 0.3, LH], [-4, DD, -4], [FX + FW + 5, -14, 0], [FX + FW + 5, FY + N * G + 10, -4]], 200, 166);
  const P = proj(C), front = facing(C);
  let R = value * KP;
  const g = mk("g", {}, svg);
  const block = (parent, x0, y0, x1, y1, r, b, z0, z1) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b), el = solid(parent);
    put(el, prism(P, front, ring, inner, z0, z1));
    return { el, ring, inner };
  };

  // the deck, then the lid on its back edge: a filleted slab leaning back
  block(g, 0, 0, DW, DD, 7, 1.8, 0, DH);
  const s = Math.sin(rad(TILT)), c = Math.cos(rad(TILT));
  const lid = (u, v, t = 0) => P(u, 1 - v * s - t * c, DH + v * c - t * s);
  const slab = fillet([[0, 0], [DW, 0], [DW, LH], [0, LH]], [6, 6, 6, 6]);
  mk("path", { d: poly(slab.map((p) => lid(p[0], p[1], 2.6))), class: "lo" }, g);
  mk("path", { d: poly(slab.map((p) => lid(p[0], p[1]))), class: "sil" }, g);
  mk("path", { d: poly(fillet([[5, 6], [DW - 5, 6], [DW - 5, LH - 5], [5, LH - 5]], [2, 2, 2, 2]).map((p) => lid(p[0], p[1]))), class: "nf lo" }, g);
  const screen = mk("path", { class: "nf" }, g);

  // keys, back row first; then the space bar and the trackpad
  const keys = [];
  const addKey = (r, k, x0, y0, x1, y1) =>
    keys.push({ r, k, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, ...block(g, x0, y0, x1, y1, 2, 0.8, DH, DH + KH), sp: spring(0, { eps: 0.01 }), drawn: NaN });
  for (let r = 0; r < ROWS; r++) for (let k = 0; k < COLS; k++) {
    const x = KX + k * KP, y = KY + r * KP;
    addKey(r, k, x, y, x + 7.4, y + 7.4);
  }
  const by = KY + ROWS * KP;
  addKey(ROWS, 0, KX + 2 * KP, by, KX + 8 * KP - 1.4, by + 7);
  mk("path", { d: poly(ringAt(P, rrect(DW / 2 - 17, by + 10, DW / 2 + 17, DD - 4, 3), DH)), class: "nf lo" }, g);

  // the tray: far half, the files, then the near wall
  const X0 = FX - 4, X1 = FX + FW + 4, Y0 = FY - 14, Y1 = FY + (N - 1) * G + 15;
  const outer = rrect(X0, Y0, X1, Y1, 6, 6), inner = rrect(X0 + 2.4, Y0 + 2.4, X1 - 2.4, Y1 - 2.4, 3.6, 6);
  mk("path", { d: poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), class: "sil" }, g);
  mk("path", { d: poly(ringAt(P, inner, WH)), class: "nf" }, g);

  const files = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g), t0 = [5, 20, 33][i % 3];
    const shape = fillet(
      [[0, 0], [FW, 0], [FW, FH - 6], [t0 + 13, FH - 6], [t0 + 13, FH], [t0, FH], [t0, FH - 6], [0, FH - 6]],
      [1, 1, 3, 1.5, 2, 2, 1.5, 3],
    );
    // at rest one file is half pulled: where the eye starts
    const up = i === 4 ? 9 : 0;
    files.push({
      i, shape, up, face: mk("path", { class: "sil" }, grp), line: mk("path", { class: "nf lo" }, grp),
      a: spring(REST, { eps: 0.05 }), z: spring(up, { eps: 0.02 }), drawn: "",
    });
  }
  const near = (ring, z) => {
    const p = ringAt(P, run(ring, front), z);
    return p[0][0] <= p[p.length - 1][0] ? p : p.reverse();
  };
  const iF = near(inner, WH), oT = near(outer, WH), oB = near(outer, 0);
  mk("path", { d: poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), class: "fo" }, g);
  mk("path", { d: open(oT), class: "nf lo" }, g);
  mk("path", { d: open(iF), class: "nf" }, g);
  mk("path", { d: open([oT[0], ...oB, oT[oT.length - 1]]), class: "nf sil" }, g);

  function drawKey(key) {
    const d = clamp(key.sp.x, 0, 1);
    if (d === key.drawn) return;
    key.drawn = d;
    put(key.el, prism(P, front, key.ring, key.inner, DH, DH + KH - d * 4.3));
  }
  function drawFile(f) {
    const th = f.a.x, z = f.z.x, sig = th.toFixed(2) + " " + z.toFixed(2);
    if (sig === f.drawn) return;
    f.drawn = sig;
    const sn = Math.sin(rad(th)), cs = Math.cos(rad(th));
    const w = (u, v) => P(FX + u, FY + f.i * G + v * sn, 2 + v * cs + z);
    f.face.setAttribute("d", poly(f.shape.map((p) => w(p[0], p[1]))));
    f.line.setAttribute("d", [FH - 13, FH - 19].map((v) => seg(w(6, v), w(FW - 6, v))).join(""));
  }

  // what is on the screen: marks in words, never letters
  const REST_TEXT = [5, 3, 7, 2, 4, 1, 6, 2, 3, 5, 2];
  let typed = REST_TEXT.slice(), last = -1;
  function drawScreen() {
    let d = "", u = 11, row = 0;
    for (const n of typed) {
      const w = 3 + n * 2;
      if (u + w > DW - 11) { u = 11; row++; }
      if (row > 5) { typed = [n]; return drawScreen(); }
      d += seg(lid(u, LH - 13 - row * 7.5), lid(u + w, LH - 13 - row * 7.5));
      u += w + 4;
    }
    // the caret
    screen.setAttribute("d", d + seg(lid(u, LH - 16 - row * 7.5), lid(u, LH - 10 - row * 7.5)));
  }

  let lit = null;
  function light(el) {
    if (el === lit) return;
    lit?.classList.remove("hi");
    el.classList.add("hi");
    lit = el;
  }

  const B = register(stage, (dt) => {
    let moving = false;
    for (const k of keys) { if (stepS(k.sp, dt)) moving = true; drawKey(k); }
    for (const f of files) {
      if (stepS(f.a, dt)) moving = true;
      if (stepS(f.z, dt)) moving = true;
      drawFile(f);
    }
    return moving;
  });
  bag.add(B.unregister);

  /** The pointer on the keyboard's plane, or on the plane of the files' tops. Both planes are still. */
  function answer(p) {
    const k = p && unproj(C, p[0], p[1], DH + KH), t = p && unproj(C, p[0], p[1], TOPZ);
    const onKeys = k && k[0] > -2 && k[0] < DW + 2 && k[1] > KY - 4 && k[1] < DD + 4;
    const onFiles = !onKeys && t && t[0] > X0 - 6 && t[0] < X1 + 6 && t[1] > Y0 - 16 && t[1] < Y1 + 26;

    let hit = null, best = Infinity;
    for (const key of keys) {
      const dist = onKeys ? Math.hypot(key.cx - k[0], key.cy - k[1]) : Infinity;
      key.sp.t = clamp(1 - dist / R, 0, 1);
      if (dist < best) { best = dist; hit = key; }
    }
    // which file, as a continuous place along the tray
    const at = onFiles ? clamp((t[1] - FY - TOPZ * Math.sin(rad(REST))) / G, 0, N - 1) : null;
    for (const f of files) {
      if (at === null) { f.a.t = REST; f.z.t = f.up; continue; }
      const d = f.i - at;
      f.a.t = clamp(d, -1, 1) * 22;
      f.z.t = 17 * clamp(1 - Math.abs(d) / (R / KP), 0, 1);
    }

    if (hit) {
      const id = keys.indexOf(hit);
      if (id !== last) { typed.push(1 + ((id * 3) % 7)); last = id; drawScreen(); }
      light(hit.el.sil);
      read.textContent = hit.r === ROWS ? "space" : `key ${hit.r + 1}·${hit.k + 1}`;
    } else if (at !== null) {
      const n = Math.round(at);
      light(files[n].face);
      read.textContent = `file ${String(n + 1).padStart(2, "0")}`;
    } else {
      if (last >= 0) { typed = REST_TEXT.slice(); last = -1; drawScreen(); }
      light(files[4].face);
      read.textContent = "rest";
    }
    B.wake();
  }
  drawScreen();
  light(files[4].face);

  let over = null;
  bag.add(pointer(stage, {
    move: (p) => { over = p; answer(p); },
    leave: () => { over = null; answer(null); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { R = v * KP; if (over) answer(over); },
    destroy: bag.dispose,
  };
}

export default mount;

// The arcade at street level: eight shops, each a project anyone can use today, the strongest first. WARES holds what stands on each counter. All eight rank in the top 28 of the 109 (data/rank.json); check a project there before giving it a shop.
const SHOPS = ['JustHireMe', 'AgentChat', 'Svara', 'Paraglide', 'PocketPad', 'Cadence', 'Fly District', 'Dry Run Visualised'], HOIST = i => i < 4 ? i / 2 : 1 + i / 4, WITH = { 'Fly District': ['with Ahmet', 'Barış Günaydın'] }, TALLER = 20; // HOIST: the shutters go up one a beat, so the strongest names can be read, then twice as fast into the band. A shop he shares has a taller counter, with room for the other name
const lift = s => { const x = clamp(s / .62); return x <= 0 ? 0 : clamp(1 - Math.pow(1 - x, 2.6)) + .035 * Math.sin(clamp((s - .42) / .34) * Math.PI); }; // a shutter thrown up, with a small bounce at the top
let SHOPFLOOR;
ROOM.shop = {
  spill: [1, .7, .42], amb: [.30, .24, .28], jamb: [.62, .50, .56], side: [.80, .76, .82], ceil: [.60, .54, .56], deep: 230, soft: 9, wet: .1,
  on: r => clamp(lift(r.s) * 1.15), lamps: (s, t, r) => [[r.open[2] / 2, 34, 120, 210, [1.62, 1.30, .98]]],
  build(d, r) {
    const [, , w, h] = r.open, W = WARES[r.ware], k = r.size * (WITH[r.ware] ? .88 : 1), A = { floor: SHOPFLOOR ||= tile(d, '#c9a184', '#6b4460', '#f0dcb8') }, c = W.wall, awn = r.awn;
    A.back = sheet(w, h, d * .7, g => { box(g, 0, 0, w + 3, h + 3, c); box(g, 0, h * .64, w + 3, h, mix(c, '#2a1440', .42)); box(g, 0, h * .64 - 2, w + 3, 3, mix(c, '#fff0d8', .5)); }); A.back.fit = true;
    A.ware = sheet(220 * k, 180 * k, d * 1.15, g => { g.scale(k, k); g.lineCap = g.lineJoin = 'round'; W.draw(g); });
    const more = WITH[r.ware] ? TALLER : 0; A.counter = sheet(w + 40, 46 + more, d, g => { box(g, 0, 7, w + 40, 39 + more, W.counter); if (more) box(g, 8, 13, w + 24, 41, mix(W.counter, '#1b1036', .30)); else for (let i = 0; i < 9; i++) box(g, 8 + i * (w + 26) / 9, 14, (w + 26) / 9 - 7, 24, mix(W.counter, '#1b1036', .22)); box(g, 0, 0, w + 40, 8, mix(W.counter, '#fff0d8', .55)); box(g, 0, 7, w + 40, 2, 'rgba(20,8,40,.35)'); });
    A.shut = sheet(w, h + 8, d, g => { const q = mix(awn, '#3a3566', .62); box(g, 0, 0, w, h + 8, q); for (let y = 0; y < h; y += 9.5) { box(g, 0, y, w, 1.6, 'rgba(255,235,240,.20)'); box(g, 0, y + 6.6, w, 2.9, 'rgba(10,6,36,.42)'); } box(g, 0, h - 10, w, 18, mix(q, '#120c30', .45)); box(g, 0, h - 10, w, 2, 'rgba(255,235,240,.3)'); round(g, w / 2 - 17, h - 5, 34, 6, 3, mix(q, '#ffffff', .4)); });
    A.awn = sheet(w + 40, 46, d, g => { const n = 9, top = w + 4, bot = w + 26, x = i => [20 + w / 2 - top / 2 + top * i / n, 20 + w / 2 - bot / 2 + bot * i / n]; for (let i = 0; i < n; i++) { const [a, b] = x(i), [e, f] = x(i + 1), q = i % 2 ? '#fff0da' : awn; poly(g, q, a, 3, e, 3, f, 30, b, 30); g.fillStyle = mix(q, '#2a1440', .16); g.beginPath(); g.moveTo(b, 30); g.lineTo(f, 30); g.ellipse((b + f) / 2, 30, (f - b) / 2, 9, 0, 0, Math.PI); g.fill(); } box(g, 20 + w / 2 - top / 2, 0, top, 4, mix(awn, '#ffffff', .35)); });
    A.sign = sheet(w + 40, 52, d, g => { const a = L.big ? 6 : 10, e = w + 40 - a, base = mix(awn, '#1c1038', .72); box(g, a - 5, 0, e - a + 10, 5, mix(awn, '#fff0e0', .35)); box(g, a, 5, e - a, 40, base); box(g, a, 43, e - a, 3, mix(awn, '#1c1038', .3)); });
    A.name = sheet(w + 40, 52, d * 1.2, g => { g.textAlign = 'center'; g.textBaseline = 'alphabetic'; let z = L.big ? 34 : 30; g.font = `400 ${z}px Gambarino`; z = Math.min(z, z * (w - 8) / g.measureText(r.ware).width); g.font = `400 ${z}px Gambarino`; g.fillStyle = '#fff3dc'; g.fillText(r.ware, w / 2 + 20, 24.5 + z * .33); });
    if (more) A.with = sheet(w + 40, 44, d * 1.2, g => { g.textAlign = 'center'; g.font = '400 21.5px Gambarino'; g.fillStyle = '#fff3dc'; WITH[r.ware].forEach((v, i) => g.fillText(v, w / 2 + 20, 17 + i * 20)); });
    return A;
  },
  draw(put, r, s, t) {
    const A = r.art, [, , w, h] = r.open, up = lift(s), pop = swell(s, .22, .5), hy = h - 34 - (WITH[r.ware] ? TALLER : 0);
    if (up > .01) { put(A.ware, w / 2 - A.ware.w / 2, hy - A.ware.h + 2, 40, { rim: 1, rk: .2, em: .16, sy: lerp(.86, 1, pop), sx: lerp(.94, 1, pop), py: A.ware.h }); put(A.counter, -20, hy, 8, { rim: 1, rk: .3 }); if (A.with) put(A.with, -20, hy + 9, 6, { em: .85, a: r.a }); }
    if (up < 1) put(A.shut, 0, -up * (h + 10), 12, { em: .62, tint: [.86, .84, 1.12] });
  },
  outside(put, r, s, t) { const A = r.art, a = r.a; put(A.awn, -20, -8, { lit: 0, out: .72, em: .10 + .16 * a }); put(A.sign, -20, -56, { lit: 0, out: .75, em: .10 + .10 * a }); put(A.name, -20, -56, { lit: 0, out: .8, em: lerp(.12, 1, ss(.12, .4, s)) }); }
};

ROOM.stair = { // the way up to the flats, with the cat on the third step: on phones
  spill: [.92, .60, .40], amb: [.24, .20, .28], jamb: [.60, .48, .56], side: [.72, .58, .60], ceil: [.5, .42, .5], deep: 330, soft: 10, wet: 0,
  on: () => .72, lamps: (s, t, r) => [[r.open[2] * .52, 30, 190, 260, [1.5, 1.08, .74]]],
  build(d, r) { const [, , w, h] = r.open, A = { floor: SHOPFLOOR ||= tile(d, '#c9a184', '#6b4460', '#f0dcb8') }; A.back = sheet(w, h, d * .6, g => { box(g, 0, 0, w + 3, h + 3, '#a5667a'); box(g, 0, h * .5, w + 3, h, '#5d3358'); }); A.back.fit = true; A.step = sheet(w + 60, 60, d, g => { box(g, 0, 0, w + 60, 60, '#7b4a5e'); box(g, 0, 0, w + 60, 7, '#f0c9a4'); box(g, 0, 7, w + 60, 3, 'rgba(30,10,40,.4)'); }); A.cat = sheet(110, 130, d, g => outline(g, 'catsit', 55, 124, 82, '#15102a')); A.arch = sheet(w + 60, h + 56, d, g => { g.translate(30, 46); const hole = () => { g.moveTo(0, h + 10); g.lineTo(0, 66); g.bezierCurveTo(0, -8, w, -8, w, 66); g.lineTo(w, h + 10); g.closePath(); }; g.fillStyle = '#a093bf'; g.beginPath(); g.rect(-9, -34, w + 18, h + 44); hole(); g.fill('evenodd'); g.strokeStyle = '#d9cdec'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h + 10); g.lineTo(0, 66); g.bezierCurveTo(0, -8, w, -8, w, 66); g.lineTo(w, h + 10); g.stroke(); box(g, -11, -42, w + 22, 10, '#cdbfe2'); poly(g, '#cdbfe2', w / 2 - 9, 12, w / 2 + 9, 12, w / 2 + 13, -14, w / 2 - 13, -14); }); return A; },
  draw(put, r, s, t) { const A = r.art, [, , w, h] = r.open; for (let i = 7; i >= 0; i--) { put(A.step, -30, h - 12 - i * 15.5, 60 + i * 30, { rim: .8, rk: .2 }); if (i === 2) put(A.cat, w * .52 - 55, h - 12 - 31 - 121, 128, { rim: 2, rk: .6, turn: .012 * Math.sin(t * 1.3), py: 120 }); } },
  outside(put, r) { put(r.art.arch, -30, -46, { lit: 0, out: .72 }); }
};
// where everything stands: four across and two high on a laptop, three across and three high on a phone, where the stairs take the ninth place
function arcade(cx, y, at) {
  BY = at - 1.4; const big = L.big, cols = big ? 4 : 3, pw = big ? 310 : 226, w = big ? 264 : 200, h = big ? 224 : 206, ph = big ? 318 : 290, low = big ? Math.max(0, C.H - 920) * .36 : (C.H - 1185) * .38, top = y + low + (big ? 250 : 262), eye = [cx, y + C.H / 2], AWN = ['#d9553d', '#2f7f86', '#e0a03a', '#5a4aa8', '#3f8a5c', '#c94a78'];
  paint(lettering(big ? [['You can use these 8 projects today.', 74]] : [['You can use these', 62], ['8 projects today.', 62]], big ? 1300 : 690, 'center'), big ? cx - 650 : cx - 345, y + low + (big ? 84 : 30)); // low: a tall screen hangs the shops further down
  (big ? SHOPS : [...SHOPS, null]).forEach((ware, i) => { const c = i % cols, q = Math.floor(i / cols), X = cx - (cols * pw) / 2 + c * pw + (pw - w) / 2, Y = top + q * ph; hang(ware ? 'shop' : 'stair', X, Y, [0, 0, w, h], [eye[0] - X, eye[1] - Y], { at: at + HOIST(i), ware, awn: AWN[(i + q) % 6], size: big ? .9 : .78, hood: false, sill: false, band: false, casing: false, pad: 10, glow: .20, floor: h + 2 }); });
  C.ledges.push(...(big ? [top + h - 1] : [0, 1].map(q => [top + q * ph + h - 1, .28]))); C.road = { x: cx, y: top + (big ? 1 : 2) * ph + h, S: sheet(900, 520, C.d * .6, g => { box(g, 0, 0, 900, 9, '#d8cbe6'); box(g, 0, 9, 900, 5, '#5b4f7e'); box(g, 0, 14, 900, 506, '#8f83ad'); for (let i = -14; i < 15; i++) line(g, 'rgba(30,18,60,.34)', 2.4, 450 + i * 66, 14, 450 + i * 240, 520); for (const v of [40, 78, 132, 210, 330, 500]) line(g, 'rgba(30,18,60,.30)', 2.4, 0, v, 900, v); }) };
  if (big) C.road.cat = sheet(130, 130, C.d, g => { g.fillStyle = 'rgba(24,12,48,.34)'; g.beginPath(); g.ellipse(68, 114, 44, 7, 0, 0, TAU); g.fill(); outline(g, 'catsit', 65, 118, 104, '#15102a'); }); // no room for the stairs here, so the cat waits on the pavement
  return [at - .6, UP, [cx, y + C.H / 2], eye, 0];
}
const road = put => { const { x, y, S, cat } = C.road; put(S, x - 450, y, { out: 1.05, sx: Math.max(1, L.W / C.U / 860), px: 450, py: 0 }); if (cat) put(cat, x + 628, y - 92, { out: 1 }); };

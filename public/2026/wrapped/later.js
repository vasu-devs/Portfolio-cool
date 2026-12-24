// The second half of the story, out in the open: one window lit for 73 days, a sky with a star for every star, and the morning after.
const NIGHT = 48.5, SKYWARD = 56, MORNING = 62, IN = 65.5, HOME = 67.5, END = 76, STARS = 2295; // NIGHT the days start; SKYWARD we look up; MORNING we look down again; IN we dive at the empty flat; HOME we're there. STARS on GitHub, 23 December 2026
let STAY = 0; // when somebody is looking around in the morning light: since when. The metro keeps its timetable
const only = R => R.n >= 0 && PROJ[R.n][0] === 'JustHireMe', ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const turns = a => a <= 0 ? 0 : a < 1 ? a * a / 3 : a < 4 ? 1 / 3 + (a - 1) / 1.5 : a < 5.5 ? 3 - 2 / 3 * Math.pow(1 - (a - 4) / 1.5, 1.5) : 3; // the sky turns three times in 5.5 s, with a dawn 1, 2.5 and 4 s in: on the beat
const days = T => ({ n: Math.max(1, Math.round(73 * turns(Math.floor((T - NIGHT) * 8 + .001) / 8) / 3)), p: turns(T - NIGHT) }); // the day we're on, and how far the sky has turned
function skyline(p) { const f = p % 1, nt = clamp(1 - ss(.04, .22, f) + ss(.70, .92, f)), dn = ss(.10, .26, f) * (1 - ss(.36, .58, f)); return { nt, dn: Math.min(dn, 1 - nt) }; }
const LOOK = b => b ? 430 : 330; // how far we tilt up to see the sky
let FIELD = null; // every star has its own place, clear of the words and of every tower: a loose scatter, and a river of them across the middle
function field() {
  const r = rng(77), W = L.W, big = L.big, H = big ? 560 : 500, u = big ? 1 : .42, o = [], bell = () => (r() + r() + r() + r() - 2) / 1.15, dep = [.26, .36, .48, .62, .74], y0 = L.H * (big ? .23 : .15);
  const roof = x => { let low = 1e9; S.city.forEach((c, k) => { let m = 1e4; for (const q of c.tops) if (q[2] < m && x > q[0] - 5 * u && x < q[1] + 5 * u) m = q[2]; low = Math.min(low, m + L.cityY + LOOK(big) * (dep[k] - .06)); }); return low - 16 * u; };
  const rows = big ? [[546, 4, 70], [334, 86, 126]] : [[128, 0, 124], [106, 132, 184]], room = big ? 100 : 46, far = (x, y) => Math.min(...rows.map(([w, a, b]) => Math.hypot(Math.max(0, Math.abs(x - W / 2) - w), Math.max(0, y0 + a - y, y - y0 - b)))) / room; // the words clear a soft space around themselves, not a box
  const pic = (PICS[skyName(1)] || {}).pic, [px, py, pw, ph] = L.plate; let cloud = () => 0; // stars stay behind the clouds, once the picture with the clouds is here
  if (pic) {
    const w = 352, h = Math.round(w * (pic.naturalHeight || pic.height) / (pic.naturalWidth || pic.width)), c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = w; c.height = h; g.drawImage(pic, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, grey = (x, y) => { const i = 4 * (y * w + x); return d[i] + d[i + 1] + d[i + 2]; }, clear = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => grey(x, y)).sort((a, b) => a - b)[w >> 2]);
    cloud = (x, y) => { const X = Math.floor(clamp((x - px) / pw) * (w - 1)), Y = Math.floor(clamp((y - .04 * LOOK(big) - py) / ph) * (h - 1)); return ss(14, 52, grey(X, Y) - clear[Y]); };
  }
  while (o.length < STARS) {
    const river = o.length % 5 < 2, a = r(), x = river ? lerp(-.01, 1.01, a) * W : r() * W, y = river ? H * lerp(big ? .84 : .80, big ? .06 : .02, a) + bell() * H * .24 : Math.pow(r(), .85) * H, f = r(), keep = r(); if (x < 3 || x > W - 3 || y < 8 * u || keep > ss(.05, 1, far(x, y)) * (1 - cloud(x, y)) * (1 - ss(.70, 1, y / H)) || y > roof(x)) continue;
    o.push({ x, y, r: u * lerp(1.15, 2.2, Math.pow(f, 6)), big: f > .965, a: lerp(.36, 1, f * f) * lerp(1, .7, y / H), c: [[1, .97, .92], [.80, .88, 1], [1, .84, .68], [1, 1, 1]][Math.floor(r() * 4)], tw: lerp(.6, 2.2, r()), ph: r() * 6, at: r() });
  }
  return o;
}
function sparkle(T, fade) { FIELD ||= field(); if (FIELD.length !== STARS) throw Error('wrong number of stars'); const u = L.big ? 1 : .42; return (add, t) => { if (fade <= 0) return; for (let i = 0; i < 9; i++) { const k = i / 8, H = L.big ? 560 : 500; add(k * L.W, H * lerp(L.big ? .84 : .80, L.big ? .06 : .02, k), 190 * u, .06, [.42, .46, 1], .055 * fade * ss(SKYWARD + .8, SKYWARD + 3, T), 2); } for (const s of FIELD) { const b = ss(0, .5, T - SKYWARD - .5 - s.at * 2.6) * fade; if (b <= 0) continue; const v = b * s.a * (.80 + .20 * Math.sin(t * s.tw + s.ph)); add(s.x, s.y, s.r, .06, s.c, v); if (s.big) add(s.x, s.y, s.r * 6.5, .06, s.c, v * .30, 2); } }; } // the brightest have a glow, not a bigger dot
function out(T) { // the camera, from the shops to the sky and down again
  const b = L.big, u = glide((T - UP - .1) / 1.7), up = glide((T - SKYWARD) / 2) * (1 - glide((T - MORNING) / 2.2)), k = Math.exp(lerp(Math.log(2.3), Math.log(1.04), u)); return { cam: [Math.sin(T * .35) * 1.5 * (b ? 1 : .42), lerp(b ? 180 : 120, 0, u) - up * LOOK(b)], zoom: k - 1, up };
}
function morning(T, t) { // everything the wide view needs from the pull-back to the last dive
  const o = out(T), c = days(T), s = T < SKYWARD ? skyline(Math.min(c.p, 2.999)) : { nt: 1, dn: 0 }, day = ss(MORNING + .5, MORNING + 2.6, T), nt = T < SKYWARD ? (T < NIGHT ? 1 : s.nt) : 1 - day, dn = T < SKYWARD ? (T < NIGHT ? 0 : s.dn) : day, sg = [], hum = .97 + .03 * Math.sin(t * 5.3) * Math.sin(t * 2.1), put = (n, on) => String(n).padStart(3, ' ').split('').forEach((d, i) => d !== ' ' && sg.push({ d: +d, s: i, on, off: .14 }));
  if (T >= NIGHT - .4 && T < SKYWARD + 1) put(c.n, flick(T, NIGHT - .4) * (1 - ss(SKYWARD, SKYWARD + .5, T)) * hum); if (T > MORNING + 1) put(109, Math.max(flick(T, MORNING + 1.5), .7 * ss(MORNING + 1.5, MORNING + 1.6, T)) * hum);
  const lit = R => { const k = R.n / 108; if (R.n < 0) return 0; if (T > MORNING) return Math.max(only(R) ? 1 : 0, ss(0, .24, T - MORNING - 1.1 - 1.7 * Math.pow(k, .8))); return only(R) ? 1 : level(R, 9.9) * lerp(.5, 1, ss(UP + .55, UP + 1.1, T)) * (1 - ss(0, .3, T - UP - .5 - .9 * ((R.i * 37) % 110) / 110)); };
  const f = T < SKYWARD ? c.p % 1 : .5, high = L.big ? 0 : Math.min(0, L.words.y - 45 - L.moon[1]) * ss(NIGHT - .8, NIGHT, T), arc = T < NIGHT || T >= SKYWARD ? (high && T < SKYWARD + .6 ? [L.moon[0], L.moon[1] + high, L.moon[2]] : null) : [L.moon[0] + L.W * .68 * (((f + .30) % 1) / .60 - .5), L.moon[1] + high + 60 * (L.big ? 1 : .42) * Math.pow(((f + .30) % 1) / .30 - 1, 2), L.moon[2]]; // the moon crosses the sky through the place where it rests, so it never hops. high: on a tablet the words sit right under it, so it rides higher there
  return { t: t + 3 * turns(T - NIGHT), count: c.n, cam: o.cam, zoom: o.zoom, lit, warm: 1.15, sign: sg, night: nt, dawn: dn, hush: ss(SKYWARD, SKYWARD + 1.5, T), stars: T > SKYWARD ? sparkle(T, 1 - ss(MORNING, MORNING + 1.6, T)) : null, moonAt: arc || undefined, moon: T < NIGHT ? 1 : T < SKYWARD ? nt : T < MORNING + 2 ? (1 - ss(SKYWARD, SKYWARD + .5, T)) : 0, train: T > MORNING ? lerp(-S.train.w - 30, L.W + 60, clamp(STAY ? ((t - STAY) % 14 - 2) / 4 : (T - MORNING - .6) / 4)) : -9999, up: o.up };
}
function later(T, t) {
  const b = L.big, q = morning(T, t), v = (out(T + .008).cam[1] - out(T - .008).cam[1]) / .016, z = (out(T + .008).zoom - out(T - .008).zoom) / .016, k = ss(UP + .42, UP + .68, T); quiet(); TAG.a = 0;
  if (T >= IN) return diving(T, t, q); if (T > MORNING + 2 && !STAY) vacant(ss(MORNING + 2.2, MORNING + 2.5, T));
  if (T > NIGHT - .1 && T < SKYWARD + .3) { const n = S.rooms.find(only).i; if (TAG.i !== n) { TAG.i = n; TAG.fresh = true; } TAG.k = 'JustHireMe'; TAG.a = ss(NIGHT - .1, NIGHT + .2, T) * (1 - ss(SKYWARD - .2, SKYWARD + .2, T)); }
  if (k < 1) { const c = { ...rove(UP - .001), t, on: r => 1, run: r => T - r.at, tight: 2.1 }; c.zoom = (1 + out(T).zoom) / (1 + out(UP).zoom); c.after = road; wall(HDR, c); }
  wide(k < 1 ? HD2 : HDR, q); finish(HDR, k < 1 ? HD2 : null, k, t, { blur: [-z * open_() * 1.6, v / L.H * open_(), .5, .56] });
  if (T > NIGHT + .2 && T < SKYWARD - .1 && LIT !== 1) throw Error('one window should be lit, not ' + LIT); if (T > MORNING + 3.2 && LIT !== 109) throw Error('all 109 should be lit, not ' + LIT);
  { const a = ss(NIGHT, NIGHT + .6, T) * (1 - ss(SKYWARD - .1, SKYWARD + .3, T)), w = (q.count === 1 ? 'day' : 'days') + (b ? ' building JustHireMe' : ' building\nJustHireMe'), d = T < SKYWARD ? ss(.25, .75, q.dawn) : 0; onSign('days', w, a * (1 - d), ss(NIGHT, NIGHT + .6, T)); onSign('daytime', w, a * d, ss(NIGHT, NIGHT + .6, T), 'ink'); } // dark letters while the sky is pale
  const a = ss(SKYWARD + 1.3, SKYWARD + 2, T) * (1 - ss(MORNING - .1, MORNING + .4, T)); say('stars', b ? 'JustHireMe has about 2,300 stars on GitHub.' : 'JustHireMe has\nabout 2,300 stars\non GitHub.', L.W / 2, b ? L.H * .23 : L.H * .15, b ? 58 : 34, a, { fix: 1, mid: 1, cls: 'mid' }); say('thumb', b ? 'A star is a thumbs-up, and they’re all up here.' : 'A star is a thumbs-up,\nand they’re all up here.', L.W / 2, b ? L.H * .23 + 84 : L.H * .15 + 132, b ? 34 : 21, a * ss(SKYWARD + 2, SKYWARD + 2.6, T), { fix: 1, mid: 1, cls: 'mid' });
  onSign('home', b ? 'projects, and one empty flat' : 'projects,\nand one\nempty flat', ss(MORNING + 1.9, MORNING + 2.5, T), ss(MORNING + 1.9, MORNING + 2.5, T), 'ink'); tagged();
}
function vacant(a) { const n = S.rooms.find(R => R.n < 0).i; if (TAG.i !== n) { TAG.i = n; TAG.fresh = true; } TAG.k = ''; TAG.a = a; } // its card and frame, so nobody has to look for it
// ---------- the empty flat ----------
ROOM.empty = {
  spill: [.30, .21, .15], amb: [.44, .38, .46], jamb: [.92, .80, .82], side: [.88, .84, .88], ceil: [.86, .80, .82], dark: .55, soft: 20, wet: .22, on: () => 1,
  lamps: (s, t, r) => [[250, 120, -260, 620, [.95, .70, .62]], [r.open[0] + (r.open[2] - r.open[0]) * .5, 240, 120, 520, [.62, .40, .22].map(v => v * bulb(s)), 1]],
  build(d) {
    const A = { floor: sheet(100, 100, Math.max(2, d * 1.6), g => { for (let i = 0; i < 4; i++) { box(g, i * 25, 0, 25, 100, ['#c08a68', '#b27c5c', '#c79270', '#ab7657'][i]); box(g, i * 25, 0, 1.4, 100, '#6b4038'); box(g, i * 25, [30, 78, 12, 60][i], 25, 1.4, '#6b4038'); } }) }; A.floor.tiled = true; // boards all the way across
    A.back = sheet(600, 469, d * .8, g => { box(g, 0, 0, 603, 472, '#e9cfc6'); const r = rng(4); for (let i = 0; i < 200; i++) { g.globalAlpha = .04; disc(g, r() * 600, r() * 469, 20 + r() * 50, r() < .5 ? '#fff' : '#9a5a5a'); } g.globalAlpha = 1; box(g, 0, 440, 603, 32, '#f3e2d8'); box(g, 0, 438, 603, 3, '#b48a84'); g.fillStyle = 'rgba(255,214,170,.55)'; for (const x of [150, 246]) poly(g, 'rgba(255,220,176,.60)', x, 110, x + 84, 92, x + 84, 300, x, 318); });
    A.bulb = sheet(40, 300, d * 1.2, g => { box(g, 19, 0, 2, 250, '#2a1c38'); round(g, 14, 248, 12, 16, 3, '#2a1c38'); disc(g, 20, 276, 14, '#ffd08c'); }); A.tin = sheet(90, 74, d * 1.3, g => { // a tin of paint, open
      const drum = (y0, y1, ...c) => { g.fillStyle = grad(g, 17, 0, 73, 0, ...c); g.beginPath(); g.moveTo(17, y0); g.lineTo(17, y1); g.ellipse(45, y1, 28, 5.6, 0, Math.PI, 0, true); g.lineTo(73, y0); g.ellipse(45, y0, 28, 5.6, 0, 0, Math.PI); g.fill(); }, ring = (y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(45, y, rx, ry, 0, 0, TAU); g.fill(); };
      drum(22, 66, '#8d84a6', '#efeaf6', '#fbf8ff', '#cdc5dc', '#857b9f'); drum(34, 54, '#9c3026', '#e2634c', '#ee7d64', '#c94b38', '#872822'); ring(22, 28, 5.6, '#f7f3fc'); ring(22.4, 25, 4.3, '#6d2630'); ring(23.2, 24, 3.4, '#dd4f39'); g.fillStyle = '#dd4f39'; g.beginPath(); g.moveTo(53.5, 25.4); g.lineTo(54.4, 29.4); g.quadraticCurveTo(54.7, 32.2, 57, 32.2); g.quadraticCurveTo(59.2, 32.2, 59.5, 30.2); g.quadraticCurveTo(60, 29, 60.6, 30.2); g.lineTo(60.9, 33.6); g.quadraticCurveTo(61.2, 36.8, 63.8, 36.8); g.quadraticCurveTo(66.4, 36.8, 66.6, 33.6); g.lineTo(67.2, 23.8); g.fill(); // paint inside, and some that ran down
      g.strokeStyle = '#453456'; g.lineWidth = 2; g.beginPath(); g.moveTo(17.5, 28); g.bezierCurveTo(20, 60, 70, 60, 72.5, 28); g.stroke(); disc(g, 17.5, 28, 2.4, '#6a5a80'); disc(g, 72.5, 28, 2.4, '#6a5a80'); });
    A.cat = sheet(140, 150, d, g => outline(g, 'catsit', 70, 144, 126, '#1a1230'));
    A.sign = sheet(430, 330, d * 1.15, g => { g.translate(15, 40); line(g, '#5b3f55', 2.6, 60, 6, 200, -34); line(g, '#5b3f55', 2.6, 340, 6, 200, -34); disc(g, 200, -34, 5, '#5b3f55'); box(g, 4, 6, 400, 276, 'rgba(40,16,50,.28)'); box(g, 0, 0, 400, 274, '#fff6e6'); g.strokeStyle = '#d9402e'; g.lineWidth = 5; g.strokeRect(13, 13, 374, 248); g.fillStyle = '#12061c'; g.textAlign = 'center'; g.font = '400 74px Gambarino'; g.fillText('Project 110', 200, 122); g.font = '400 51px Gambarino'; g.fillText('could be yours.', 200, 194); });
    return A;
  },
  draw(put, r, s, t) {
    const A = r.art, [x0, , x1] = r.open, k = bulb(s), cx = (x0 + x1) / 2; under(put, x1 - 252, foot(360) - 2, 362, 58, 10, .6); put(A.tin, x1 - 300, foot(360) - 70, 360, { rim: 1.4, rk: .3 }); put(A.bulb, cx - 20, L.big ? -140 : -152, 250, { em: lerp(.1, .95, k), turn: .012 * Math.sin(t * 1.1), py: 0 }); if (k > 0) { haze(put, cx, L.big ? 137 : 125, 249, 74, [1, .62, .30], .34 * k); haze(put, cx, L.big ? 137 : 125, 248, 21, [1, .90, .70], 3.2 * k); }
  },
  outside(put, r, s, t) { const A = r.art, [x0, , x1] = r.open, cx = (x0 + x1) / 2; put(A.sign, cx - 215, L.big ? 178 : 190, { lit: 0, out: .62, em: .52, turn: .012 * Math.sin(t * 1.25) + .05 * Math.exp(-Math.max(0, s) * 1.6) * Math.sin(s * 7), px: 215, py: 6 }); put(A.cat, x1 - 150, 640 - 143, { rim: 2.4, rk: .5 }); }
};
const bulb = s => flick(s, 1.5);
let FLAT; // where the empty flat hangs on the wall
const roomy = () => L.big ? 0 : Math.max(0, C.H - 1190); // a tall phone has room to spread the last words out
function empty(mid) {
  BY = IN; const b = L.big, y = -9 * C.step, r = hang('empty', 0, y, b ? [0, 0, 760, 640] : [70, 0, 690, 640], [380, 300], { at: HOME, pad: b ? 72 : 40 }); FLAT = { cam: mid(9), eye: mid(9), r };
  const ink = '#2b1240', air = roomy(); paint(lettering([['I’m Vasu.', b ? 112 : 84, ink]], 640, b ? 'left' : 'center'), b ? -668 : 60, y + (b ? 96 : 684 + air * .12)); paint(lettering((b ? ['I build apps and AI tools,', 'and I’m open to', 'freelance work.'] : ['I build apps and AI tools, and', 'I’m open to freelance work.']).map(v => [v, 47, ink]), b ? 600 : 640, b ? 'left' : 'center'), b ? -668 : 60, y + (b ? 238 : 776 + air * .16));
  if (REC) paint(lettering([['siddhvasudev.com', b ? 60 : 56, ink]], 640, b ? 'left' : 'center'), b ? -668 : 60, y + (b ? 470 : 908 + air * .24)); // on the page itself there are two real links here instead
  C.ledges.push(y + (b ? 716 : C.step - 90));
}
const DAWN = [1.10, .90, .97];
function diving(T, t, q) { const R = S.rooms.find(R => R.n < 0), o = out(IN), d = fly(T, IN, HOME, o, R, FLAT), k = ss(.42, .80, d.u), s = { cam: [FLAT.r.x + 380 - (d.at[0] - L.W / 2) / (C.U * d.k), FLAT.r.y + 320 - (d.at[1] - L.H / 2) / (C.U * d.k)], eye: [FLAT.eye[0] - 14, FLAT.eye[1] + 12], zoom: d.k, words: ss(.80, .97, d.u), t, on: () => 1, run: r => T - r.at, sky: DAWN }; const all = q.lit; q.lit = r => all(r) * lerp(1, .2, ss(IN + .05, IN + .5, T)); q.cam = d.cam; q.zoom = d.zoom; if (k < 1) wide(HDR, q); if (T < IN + .6) { vacant(1 - ss(IN + .2, IN + .5, T)); tagged(); } if (k > 0) wall(k < 1 ? HD2 : HDR, s); const v = (fly(T + .008, IN, HOME, o, R, FLAT).u - fly(T - .008, IN, HOME, o, R, FLAT).u) / .016; finish(HDR, k > 0 && k < 1 ? HD2 : null, k, t, { blur: [Math.log(d.b) * v * .08, 0, d.at[0] / L.W, d.at[1] / L.H] }); }
function fly(T, a, b, q0, R, F) { // the wide camera dives at one window of the block until it is as big as the close one
  const c = [L.W * .5, L.H * .56], p = [L.bx + R.x + R.w / 2, L.by + R.y + R.h / 2], z0 = 1 + q0.zoom, z1 = (L.big ? 760 : 620) * C.U / R.w, u = glide((T - a) / (b - a)), z = Math.exp(lerp(Math.log(z0), Math.log(z1), u)), s0 = p.map((v, i) => c[i] + (v - c[i] - q0.cam[i]) * z0), k = (1 / z0 - 1 / z) / (1 / z0 - 1 / z1), end = [L.W / 2 + (F.r.x + 380 - F.cam[0]) * C.U, L.H / 2 + (F.r.y + 320 - F.cam[1]) * C.U], at = s0.map((v, i) => lerp(v, end[i], k)); return { cam: p.map((v, i) => v - c[i] - (at[i] - c[i]) / z), zoom: z - 1, at, k: z / z1, u, b: z1 / z0 };
}
function ending(T, t) { const h = clamp((T - HOME) / 9); quiet(); wall(HDR, { cam: FLAT.cam, eye: [FLAT.eye[0] + lerp(-14, 14, h), FLAT.eye[1] + lerp(12, -12, h)], zoom: lerp(1, 1.03, ease(h)), t, on: () => 1, run: r => T - r.at, sky: DAWN }); finish(HDR, null, 0, t); }

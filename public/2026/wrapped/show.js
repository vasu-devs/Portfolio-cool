// The whole story on one clock. show(T, t) is pure: T is where we are in the story, t keeps the world moving. Same T and t, same picture.
let VEIL = 0, LIFT = 0; // VEIL is 1 while the cover is up: its title stands where the moon is, and on a phone the whole scene waits LIFT lower
const TAG = { i: -1, a: 0, k: '' }; // the name tag the house puts up by itself
// ---------- words that live in the picture ----------
const said = {};
function say(id, text, x, y, size, a, o = {}) { // x, y on the wall of the block, in layout units; they move with it
  let e = said[id]; if (!e) { e = said[id] = document.createElement('p'); e.className = 'w ' + (o.cls || ''); document.getElementById('words').append(e); }
  if (a < .004) { if (e.on !== 0) { e.style.visibility = 'hidden'; e.on = 0; } return; } if (e.on !== 1) { e.style.visibility = 'visible'; e.on = 1; } if (e.txt !== text) { e.textContent = e.txt = text; }
  const c = [L.W * .5, L.H * .56], k = 1 + VIEW.zoom, X = c[0] + (x - c[0] - VIEW.cam[0]) * k, Y = c[1] + (y - c[1] - VIEW.cam[1]) * k, s = e.style; s.fontSize = (size * Z).toFixed(2) + 'px'; s.opacity = a.toFixed(3); s.transform = `translate(${(((o.fix ? x : X) + (o.dx || 0)) * Z).toFixed(2)}px,${((o.fix ? y : Y) * Z).toFixed(2)}px)${o.mid ? ' translate(-50%,0)' : ''}`;
}
const onSign = (id, text, a, t0, cls) => { const u = L.big ? 1 : .42; say(id, text, L.words.x, L.words.y, L.words.size, a, { dx: (1 - Math.min(1, t0)) * -10 * u, cls }); };

// ---------- 1 and 2: the lights come on, and some go out ----------
const LINE = { made: ['projects I started this year', 'projects\nI started\nthis year'], once: ['never got a second day of work', 'never got\na second day\nof work'] }, line_ = k => LINE[k][L.big ? 0 : 1];
function early(T, t) {
  const u = L.big ? 1 : .42, e = (ss(0, 1, clamp(T / 10) * .5 + .25) - .15625) / .6875, die = q => T < 5 + q ? 1 : (1 - ss(5.02 + q, 5.42 + q, T)) * (1 - .5 * Math.exp(-Math.pow((T - 5.16 - q) / .04, 2))), hum = .97 + .03 * Math.sin(t * 5.3) * Math.sin(t * 2.1), rest = lerp(1, .14, ss(5.12, 5.5, T)), tw = a => Math.exp(-Math.pow((T - a) / .07, 2)) + Math.exp(-Math.pow((T - a - .26) / .06, 2));
  const sign = [[1, 0, .95, 0], [0, 1, 1.05, .08], [9, 2, 1.15, .16]].map(([d, s, a, q]) => ({ d, s, on: flick(T, a) * die(q) * hum, off: rest })).concat([[3, 1, 5.52], [6, 2, 5.58]].map(([d, s, a]) => ({ d, s, on: flick(T, a) * hum, off: .16 })));
  return { t, moon: 1 - VEIL, cam: [lerp(-9, 9, e) * u + Math.sin(T * .35) * 1.5 * u, lerp(12, -12, e) * u - LIFT * ss(0, 1, VEIL)], zoom: lerp(0, L.big ? .042 : .035, e), lit: R => level(R, T), warm: 1 + .12 * ss(6, 9, T), reach: R => ss(R.off - 1.1, R.off - .05, T), sign, train: lerp(-S.train.w - 30, L.W + 60, clamp((T - (T < 5 ? -1.6 : 6.9)) / 3.9)), low: LIFT ? 1 - ss(.10, .55, VEIL) : 1, tw: tw(1.05) + tw(5.12) + tw(3.7) * .7 };
}
function show(T, t) {
  TICK = t; if (T >= UP) return T < HOME + .02 ? later(T, t) : ending(T, t); if (T >= DIVE) return closer(T, t);
  const q = early(T, t); tags(T); wide(HDR, q); finish(HDR, null, 0, t);
  if ((T > 3.25 && T < 5.1 && LIT !== 109) || (T > 8.1 && LIT !== 73)) throw Error('wrong number of lit windows: ' + LIT);
  onSign('made', line_('made'), ss(1.4, 2.1, T) * (1 - ss(4.95, 5.45, T)), ss(1.4, 2.1, T)); onSign('once', line_('once'), ss(5.75, 6.5, T), ss(5.75, 6.5, T)); tagged();
}

// ---------- 3 to 5: into one window, up past four more, then two rooms that talk to each other, then the judges ----------
const open_ = () => L.big ? 1 / 30 : 1 / 13; // how long the shutter stays open, in seconds: longer on a phone, where every window fills the screen and would flicker past
const DIVE = 9.85, LIT0 = 11, EACH = 3, CLIMB = .8, FIVE = ['svara', 'fishslop', 'pocketpad', 'estimateio', 'ori'], TALK = 26, JUDGE = 32, OPEN = 40, UP = 46.5; // when the dive starts; when we reach the first window; seconds at each; seconds to climb a floor
let STOPS; // every place the close camera rests: [arrives, leaves, the wall point in the middle of the screen, the point we stand in front of]
const glide = x => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); }, quiet = () => { for (const k in said) { said[k].style.visibility = 'hidden'; said[k].on = 0; } document.getElementById('show').style.opacity = 0; };
function storeys() { // hangs every close window on the wall, floor by floor
  const big = L.big, mid = i => [380 - (C.home[0] - L.W / 2) / C.U, 300 - i * C.step - (C.home[1] - L.H / 2) / C.U]; STOPS = []; C.ledges = [];
  FIVE.forEach((k, i) => { BY = i < 3 ? 9.7 + i / 100 : LIT0 + i * EACH - 1.3; const y = -i * C.step, r = hang(k, 0, y, big ? [0, 0, 760, 640] : [70, 0, 690, 640], [380, 300]), R = r.R, at = LIT0 + i * EACH; r.at = at; const rows = [[R.name, big ? 112 : 92], ...halves(R.line, 47, big ? 520 : 610).map(v => [v, 47, '#ffe6c4'])]; paint(lettering(rows, big ? 580 : 640, big ? 'left' : 'center'), big ? -668 : 60, y + (big ? 206 : 706)); STOPS.push([at, at + EACH - CLIMB, mid(i), [big ? 250 : 380, 300 + y]]); C.ledges.push(y + (big ? 716 : C.step - 330)); });
  { // the tin-can telephone: side by side on a laptop, one above the other on a phone
    BY = TALK - 1.3; const y = -5 * C.step, at = TALK, cx = STOPS[4][2][0], o = big ? [0, 0, 580, 470] : [0, 0, 620, 376], a = hang('him', big ? cx - 700 : 38, y, o, big ? [700, 250] : [310, 474], { at, hood: false, glow: .72 }), b = hang('ai', big ? cx + 120 : 38, y + (big ? 0 : 554), o, big ? [-120, 250] : [310, -100], { at, hood: false, glow: .80 }), z = big ? 60 : 56;
    paint(lettering([['I had the ideas.', z]], big ? 580 : 600, 'center'), a.x + (big ? 0 : 10), a.y + o[3] + (big ? 62 : 48)); paint(lettering([['AI wrote most of the code.', z]], big ? 640 : 640, 'center'), b.x - (big ? 30 : 10), b.y + o[3] + (big ? 62 : 48), T => ss(at + IDEA_AT[0] + RIDE - .1, at + IDEA_AT[0] + RIDE + .3, T)); STOPS.push([at, at + 6 - CLIMB, big ? [cx, y + 290] : [348, y + 546], big ? [cx, y + 250] : [348, y + 474]]); C.ledges.push(y + (big ? 716 : C.step - 200)); C.pair = [a, b]; }
  { // the judges
    BY = JUDGE - 1.3; const y = -6 * C.step, at = JUDGE, cx = STOPS[4][2][0], o = big ? [0, 0, 960, 480] : [0, 0, 640, 480], r = hang('judges', big ? cx - 480 : 28, y, o, [(o[2]) / 2, 240], { at, hood: false, glow: .85 }), z = big ? 58 : 58; const say_ = (rows, c, below, a) => paint(lettering(rows.map(v => [v, z, c]), big ? 1100 : 680, 'center'), big ? cx - 550 : 8, y + o[3] + (big ? 58 : 66) + below * z * 1.18, a), told = big ? ['I asked AI to score every project,', 'and not to be nice about it.'] : ['I asked AI to score', 'every project, and not', 'to be nice about it.']; say_(told, '#ffe6c4', 0); say_(big ? ['The best got 5.7 out of 10.'] : ['The best got 5.7', 'out of 10.'], '#fff3dc', told.length + (big ? .12 : .3), T => ss(at + 2.6, at + 3, T)); STOPS.push([at, at + 6.2, big ? [cx, y + 354] : [348, y + 416], big ? [cx, y + 240] : [348, y + 240]]); STOPS.push(arcade(cx, C.step + 520, OPEN)); }
  empty(mid); for (const r of C.rooms) r.till = (STOPS.find(s => s[0] === r.at) || [])[1] ?? 1e9;
}
function string(put, T, t) { // the string between the two tins, humming when an idea runs along it
  const [a, b] = C.pair, s = T - a.at; if (s < -1.2 || s > 7) return; const at = r => { C.open = r.open; [MIDX, MIDY] = r.mid; GROUND = r.floor; const [x, y] = r.R.spot(r); return [r.x + x, r.y + y]; }, p = at(a), q = at(b), big = L.big; p[0] += big ? 22 : -22; q[0] += -22;
  const x0 = Math.min(p[0], q[0]) - (big ? 20 : 170), y0 = Math.min(p[1], q[1]) - 60, w = Math.abs(p[0] - q[0]) + (big ? 40 : 210), h = Math.abs(p[1] - q[1]) + (big ? 190 : 120); if (!C.line) { C.line = sheet(w, h, C.d, () => {}); C.bits = IDEAS.map(f => sheet(80, 70, C.d * 1.3, f)); }
  const run = IDEA_AT.map(x => (s - x) / RIDE), live = run.some(k => k > 0 && k < 1.25), c = big ? [(p[0] + q[0]) / 2, Math.max(p[1], q[1]) + 96] : [Math.min(p[0], q[0]) - 234, (p[1] + q[1]) / 2 - 46], f = k => { const m = 1 - k, hum = live ? Math.sin(k * 21 - t * 60) * 2.4 * Math.sin(k * Math.PI) : 0; return [m * m * p[0] + 2 * m * k * c[0] + k * k * q[0] + (big ? 0 : hum), m * m * p[1] + 2 * m * k * c[1] + k * k * q[1] + (big ? hum : 0)]; };
  redraw(C.line, g => { for (const [col, lw, dy] of [['rgba(20,10,40,.45)', 3.4, 5], ['#ffeacb', 2.6, 0]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = f(i / 60); g[i ? 'lineTo' : 'moveTo'](x - x0, y - y0 + dy); } g.stroke(); } }); put(C.line, x0, y0, { em: .55 });
  run.forEach((k, i) => { if (k <= 0 || k >= 1) return; const e = k * k * (3 - 2 * k), [x, y] = f(e), z = 1.7 * Math.min(1, k * 7, (1 - k) * 7); put(C.bits[i], x - 40, y - 42, { em: .92, sx: z, sy: z, turn: Math.sin(k * 12) * .12 }); });
}
function rove(T) { // where the close camera is
  let i = 0; while (i < STOPS.length - 1 && T >= STOPS[i][1]) i++; const s = STOPS[i], p = STOPS[Math.max(0, i - 1)], k = i ? glide((T - p[1]) / (s[0] + .05 - p[1])) : 1, h = clamp((T - s[0] + .4) / (s[1] - s[0] + .4)), near = q => 1 + (q[4] ?? .035), d = i % 2 ? -1 : 1, m = (a, b) => a.map((v, j) => lerp(v, b[j], k));
  const c = m(p[2], s[2]), e = m(p[3], s[3]); return { cam: c, eye: [e[0] + lerp(-14, 14, h) * d, e[1] + lerp(12, -12, h) * d], zoom: k < 1 ? lerp(near(p), 1, k) : lerp(1, near(s), clamp((T - s[0] - .05) / (s[1] - s[0] - .05))), i };
}
function flyTo(T, name) { // the wide camera dives at one window of the block until that window is the size of the close one
  const q0 = early(DIVE, DIVE), R = S.rooms.find(r => r.n >= 0 && PROJ[r.n][0] === name), c = [L.W * .5, L.H * .56], p = [L.bx + R.x + R.w / 2, L.by + R.y + R.h / 2], a = 1 + q0.zoom, b = (L.big ? 760 : 620) * C.U / R.w, u = glide((T - DIVE) / (LIT0 - DIVE)), z = Math.exp(lerp(Math.log(a), Math.log(b), u)), s0 = p.map((v, i) => c[i] + (v - c[i] - q0.cam[i]) * a), k = (1 / a - 1 / z) / (1 / a - 1 / b), at = s0.map((v, i) => lerp(v, C.home[i], k));
  return { cam: p.map((v, i) => v - c[i] - (at[i] - c[i]) / z), zoom: z - 1, at, k: z / b, u };
}
function closer(T, t) {
  const run = r => T - r.at, fall = 1 - .8 * ss(38.25, 38.55, T), on = r => lerp(r.at === LIT0 ? .8 : .55, 1, ss(-.7, .25, run(r))) * (r.kind === 'shop' ? 1 : fall * lerp(1, .55, ss(r.till, r.till + .35, T))), // a room dims a little as we leave and comes up as we arrive
     q = { ...rove(T), t, at: T, on, run }, y = x => rove(x).cam[1], v = (y(T + .008) - y(T - .008)) / .016;
  if (T < LIT0) { const d = flyTo(T, 'Svara'), w = early(T, t), sp = (flyTo(T + .008, 'Svara').u - flyTo(T - .008, 'Svara').u) / .016, k = ss(.42, .80, d.u); Object.assign(w, { cam: d.cam, zoom: d.zoom, lit: R => level(R, T) * (R.n >= 0 && PROJ[R.n][0] === 'Svara' ? 1 : lerp(1, .22, ss(DIVE, DIVE + .36, T))) }); q.zoom = d.k; q.words = ss(.80, .97, d.u); const z = C.U * q.zoom; q.cam = [380 - (d.at[0] - L.W / 2) / z, 300 - (d.at[1] - L.H / 2) / z]; if (k < 1) wide(HDR, w); if (k > 0) wall(HD2, q); if (T < 10.2) { TAG.a = 0; tagged(); onSign('once', line_('once'), 1 - ss(DIVE, DIVE + .25, T), 1); } else quiet(); finish(HDR, HD2, k, t, { blur: [sp * .16, 0, d.at[0] / L.W, d.at[1] / L.H] }); return; }
  q.after = put => { string(put, T, t); if (T > 38) road(put); }; q.tight = lerp(1, 2.1, ss(38.6, 39.2, T)); quiet(); wall(HDR, q); finish(HDR, null, 0, t, { blur: [0, v * C.U / L.H * Math.max(open_(), (1 - fall) / 24), .5, .5] }); // on the way down to the street the lights are low and the wall is a blur, or six bright windows would flicker past in a second
}

// ---------- names ----------
function windowAt(x, y) { const c = [L.W * .5, L.H * .56], k = 1 + VIEW.zoom, X = (x / Z - c[0]) / k + c[0] + VIEW.cam[0] - L.bx, Y = (y / Z - c[1]) / k + c[1] + VIEW.cam[1] - L.by, i = Math.floor(Y / L.ch) * L.cols + Math.floor(X / L.cw); return X < 0 || Y < 0 || X >= L.cols * L.cw || Y >= L.rows * L.ch ? -1 : i; }
function place(el, i, fresh) { // sets a name tag above window i; its little point always meets the window
  const R = S.rooms[i], c = [L.W * .5, L.H * .56], k = 1 + VIEW.zoom, sx = (c[0] + (L.bx + R.x + R.w / 2 - c[0] - VIEW.cam[0]) * k) * Z, sy = (c[1] + (L.by + R.y - c[1] - VIEW.cam[1]) * k) * Z; if (fresh) { [el.children[0].textContent, el.children[1].textContent] = WHO(R); el.size = [el.offsetWidth, el.offsetHeight]; }
  const [w, h] = el.size, x = clamp(L.u < 1 && sx > innerWidth * .5 ? sx - 24 : sx - w / 2, 10, innerWidth - w - 10); for (const [n, v] of [['--n', sx - x], ['--w', R.w * k * Z + 8], ['--h', R.h * k * Z + 8]]) el.style.setProperty(n, v.toFixed(1) + 'px'); return [x, sy - h - 9]; }
function plate(i) { const el = document.getElementById('name'); if (i === HOV.i) return; const was = HOV.i; HOV.i = i; cv.style.cursor = i < 0 ? '' : 'pointer'; if (i < 0) { el.classList.remove('on'); return; } HOV.used = true; el.classList.remove('below'); const [x, y] = place(el, i, true); el.style.transition = was < 0 ? 'opacity .16s' : ''; el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; el.classList.add('on'); }
// Until someone points at a window, the house names two itself: one that is lit, and one that went dark. On a phone both sit at the edge, so the tag opens over the sky.
const SHOW = [['JustHireMe', 3.4, 4.9], ['LiveMeme', 7.7, 9.6]], NAMED = [['EstimateIO', 3.4, 4.9], ['TradeBot', 7.7, 9.6]];
function tags(T) { TAG.a = 0; if (HOV.used) return; for (const [n, a, b] of L.big ? SHOW : NAMED) { const v = ss(a, a + .22, T) * (1 - ss(b, b + .2, T)); if (v > TAG.a) { TAG.a = v; if (TAG.k !== n) { TAG.k = n; TAG.i = S.rooms.find(R => R.n >= 0 && PROJ[R.n][0] === n).i; TAG.fresh = true; } } } }
function tagged() { const el = document.getElementById('show'), a = TAG.a; if (!a) { el.style.opacity = 0; return; } const [x, y] = place(el, TAG.i, TAG.fresh); TAG.fresh = false; el.style.opacity = a; el.style.transform = `translate(${x.toFixed(2)}px,${(y + (1 - a) * 7).toFixed(2)}px)`; }

// ---------- start ----------
window.seek = T => { show(T, T); };
const CAT = 3, REHEARSE = [[10.4, 9.73], [14.3, 9.74], [17.3, 12], [20.3, 18.75], [23.3, 21.75], [27, 24.75], [33, 30.75], [39.6, 38.65], [46.9, 46.1], [53, 47.1], [59, 55.1], [66.6, 65.6], [75, 65.6]]; // a frame from every set, and when it's due: drawn once where nobody sees it, right after its drawings are made, so no set has to be put up while the story is running
async function build() { // the opening, and a list of everything after it; again after a resize. The night sky is handed over before the stars are sorted by its clouds, and only then let go
  wipe(); SHOPFLOOR = FIELD = null; await setup(); closeSetup(); storeys(); const night = PICS[skyName(1)], mine = L; if (night) night.then(() => { if (L === mine) lazy(55, () => { S.sky[1](); FIELD ||= field(); letGo(skyName(1)); }); });
  for (const [T, due] of REHEARSE) lazy(due, () => { DRY = true; try { show(T, T); } finally { DRY = false; quiet(); TAG.i = -1; TAG.k = ''; } }); if (REC) { await Promise.all(Object.values(PICS)); await nap(); if (!window.LATE) tend(1e9); } // a film waits for all of it
}
const parsed = new Promise(ok => document.readyState === 'loading' ? addEventListener('DOMContentLoaded', ok, { once: true }) : ok()), painted = new Promise(ok => { requestAnimationFrame(() => setTimeout(ok)); setTimeout(ok, 200); }); // the font can be ready before the last scripts have arrived; and the cover is on the screen before any heavy work starts
Promise.all([parsed, painted, document.fonts.load('40px Gambarino').catch(e => console.warn('E_FONT', e.message))]).then(async () => { const t0 = performance.now(); await build(); show(0, 0); window.BUILD = performance.now() - t0; window.READY = true; document.body.classList.add('ready', REC ? 'film' : 'live'); dispatchEvent(new Event('ready')); }).catch(e => { console.error('E_BUILD', e.message); sorry(); });

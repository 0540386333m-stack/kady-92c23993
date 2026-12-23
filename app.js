'use strict';
/* كادي الحلوة: برنامج يومي لطفلة عمرها 4 سنوات. المادة كلها في content.json، والأصوات في voice/. */
const Q = new URLSearchParams(location.search), TEST = Q.has('test'), $ = document.getElementById('app'), B = document.body;
const ST = ['letter', 'number', 'color', 'shape', 'homework'], KEY = { letter: 'l', number: 'n', color: 'c', shape: 's' };
const TINT = { letter: ['#9B6BD9', '#7446B3', '#EADFFB', '#CDB9EC'], number: ['#3FA7E0', '#2580B5', '#D8EEFB', '#A9D3EC'], color: ['#F7A928', '#C97F09', '#FFF0D0', '#EFD092'], shape: ['#3DBB8B', '#24906A', '#D9F3E7', '#A5DCC5'], homework: ['#E8578A', '#B93463', '#FFDDE7', '#F0B3C6'] };
const CNAME = { red: 'أحمر', yellow: 'أصفر', blue: 'أزرق', green: 'أخضر', orange: 'برتقالي', purple: 'بنفسجي', pink: 'وردي' }, SNAME = { circle: 'دائرة', square: 'مربع', triangle: 'مثلث', rectangle: 'مستطيل', star: 'نجمة', heart: 'قلب', crescent: 'هلال' };
const P = {
  circle: 'M50 6a44 44 0 1 1-.01 0z', square: 'M14 9h72q5 0 5 5v72q0 5-5 5H14q-5 0-5-5V14q0-5 5-5z', triangle: 'M46 13q4-6 8 0l39 69q3 7-5 7H12q-8 0-5-7z', rectangle: 'M31 4h38q5 0 5 5v82q0 5-5 5H31q-5 0-5-5V9q0-5 5-5z',
  star: 'M50 5l13.5 28.6 31.3 4.1-22.9 21.7 5.8 31L50 75.3 22.3 90.4l5.8-31L5.2 37.7l31.3-4.1z', heart: 'M50 92C18 68 5 50 5 32 5 17 16 8 28 8c10 0 18 6 22 15C54 14 62 8 72 8c12 0 23 9 23 24 0 18-13 36-45 60z', crescent: 'M60 6A45 45 0 1 0 93 68 37 37 0 1 1 60 6z',
  blob: 'M50 7c14-6 27 4 31 16 5 11 15 17 12 31-3 15-17 17-25 28-8 12-23 14-33 5C25 79 9 77 6 62 3 48 15 41 19 29 23 15 36 13 50 7z', balloon: 'M50 5c22 0 36 17 36 37 0 21-17 38-32 44l5 8H41l5-8C31 80 14 63 14 42 14 22 28 5 50 5z' };
const svg = (id, fill) => `<svg viewBox="0 0 100 100"><path d="${P[id]}" fill="${fill}"/></svg>`, img = (n, c = '') => `<img src="pic/${n}.webp" alt="" class="${c}">`;
const I = { back: '<svg viewBox="0 0 24 24" fill="none" stroke="#4A2545" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>', ear: '<svg viewBox="0 0 24 24" fill="none" stroke="#4A2545" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.500 9.500zM16 9a4.500 4.500 0 010 6M18.500 6a8.500 8.500 0 010 12"/></svg>', play: '<svg viewBox="0 0 24 24"><path d="M7 4.500v15q0 2 2 1l11-7.300q1.500-1.200 0-2.400L9 3.500q-2-1-2 1z" fill="#fff"/></svg>', ok: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5.500 5.500L20 6.500"/></svg>' };
let C, D, view = 0, run = 0, replay = () => {};
const rnd = a => a[Math.random() * a.length | 0], mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const q = Q.get('date'); if (q) return q; const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* الحفظ */
const ZERO = { day: 1, done: [], stars: 0, gems: 0, lastDay: '', miss: {}, met: false }; let S = { ...ZERO, miss: {} };
const load = () => { try { S = { ...ZERO, miss: {}, ...JSON.parse(localStorage.getItem('kady.v1') || '{}') }; } catch {} };
const save = () => { try { localStorage.setItem('kady.v1', JSON.stringify(S)); } catch {} };
const full = () => S.done.length === ST.length;
const nextDay = () => { if (full() && S.day < C.days.length) { S.day++; S.done = []; save(); return true; } };

/* الصوت: عنصر واحد يُفتح بأول لمسة. الملف مباشرة أولًا (sw.js يجيب سفاري بالأجزاء)، والرابط الداخلي احتياط إن رُفض */
const A = new Audio(), URLS = new Map(); let cut = () => {}, inner = false; if (TEST) window.__said = [];
const clip = id => { if (!URLS.has(id)) URLS.set(id, fetch(`voice/${id}.mp3`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b instanceof Blob && b.type ? b : new Blob([b], { type: 'audio/mpeg' }))).catch(() => { URLS.delete(id); return ''; })); return URLS.get(id); };
/** ينطق بالتتابع. يعيد true إن اكتمل، وfalse إن قطعه كلام أحدث. */
function say(...ids) {
  cut(); let dead = false, end = () => {}; cut = () => { dead = true; A.pause(); end(); };
  return (async () => {
    for (const id of ids) {
      if (dead) return false;
      if (TEST) { window.__said.push(id); await new Promise(r => setTimeout(r, 5)); continue; }
      for (const useClip of [inner, !inner]) {
        const src = useClip ? await clip(id) : `voice/${id}.mp3`; if (dead) return false; if (!src) continue;
        const ok = await new Promise(r => { const t = setTimeout(() => r(true), 9000), slow = setTimeout(() => fin(false), 2500), fin = v => { clearTimeout(t); clearTimeout(slow); r(v); }; A.onplaying = () => clearTimeout(slow); end = () => fin(true); A.onended = () => fin(true); A.onerror = () => fin(false); A.src = src; const p = A.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') fin(e.name === 'NotAllowedError'); }); });
        if (dead) return false; if (ok) { inner = useClip; break; }
      }
    }
    return !dead;
  })();
}
const wait = ms => new Promise(r => setTimeout(r, TEST ? 12 : ms));
/** ينتظر، ثم يوقف المشهد القديم إن خرجت منه البنت. */
const STOP = {}, H = async p => { const r = run, v = await p; if (r !== run) throw STOP; return v; };
const go = f => { run++; f().catch(e => { if (e !== STOP) { console.error(e); if (TEST) throw e; home(); } }); };
const praise = () => rnd(['ok1', 'ok2', 'ok3', 'ok4', 'ok5']);
document.addEventListener('visibilitychange', () => { if (document.hidden) A.pause(); else if (B.dataset.screen !== 'start' && !A.ended && A.src && A.paused) A.play().catch(() => {}); });

/* الشاشات */
const show = (name, html, cls = '') => { B.dataset.screen = name; $.className = cls; $.innerHTML = html; };
const paint = s => { const [, , bg, base] = TINT[s]; B.style.background = bg; B.style.setProperty('--base', base); };
function room(name, step, of, html, cls = '') {
  show(name, `<div class="bar"><button class="rd" data-back aria-label="رجوع">${I.back}</button><div class="dots">${Array.from({ length: of }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div><button class="rd" data-replay aria-label="أعيدي الصوت">${I.ear}</button></div><div class="room ${cls}">${html}</div>`);
  $.querySelector('[data-back]').onclick = () => { view = 0; home(); }; $.querySelector('[data-replay]').onclick = () => replay(); return $.querySelector('.room');
}
const ask = (...ids) => { replay = () => { say(...ids); }; return say(...ids); };
const crown = (gems, fresh = 0) => { const X = [31, 59, 89, 120, 151, 181, 209], Y = [113, 119, 122.5, 123.5, 122.5, 119, 113]; return `<svg viewBox="0 0 240 150"><path d="M22 128L10 44q0-7 6-3l40 32L84 18q4-6 8 0l28 44 28-44q4-6 8 0l28 55 40-32q6-4 6 3l-12 84q-98 22-196 0z" fill="#FFC22E"/><path d="M22 128L10 44q0-7 6-3l5 4 13 86q-6-1-12-3z" fill="#FFDB7A"/><path d="M19 101q101 22 202 0l-4 28q-97 21-194 0z" fill="#E59F12"/>${[[12, 38, 9], [88, 13, 10], [152, 13, 10], [228, 38, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFDB7A"/>`).join('')}${X.map((x, i) => { const lit = i < gems, c = C.days[i].color.hex; return `<g class="gem ${lit ? 'lit' : ''} ${i + 1 === fresh ? 'new' : ''}" data-gem="${i + 1}" data-lit="${+lit}"><circle cx="${x}" cy="${Y[i]}" r="15" fill="transparent"/><circle cx="${x}" cy="${Y[i]}" r="10.500" fill="${lit ? c : '#C98A0E'}" stroke="${lit ? '#fff' : '#B87C08'}" stroke-width="2.500"/>${lit ? `<circle cx="${x - 3.5}" cy="${Y[i] - 3.5}" r="3" fill="#fff" opacity=".8"/>` : ''}</g>`; }).join('')}</svg>`; };
const hills = '<svg class="sky" viewBox="0 0 390 844" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9DC"/><stop offset=".7" stop-color="#FFD3DF"/></linearGradient></defs><path d="M0 0h390v844H0z" fill="url(#g)"/><path d="M0 420Q110 330 230 400T390 380V844H0z" fill="#FBE3C8" opacity=".7"/><path d="M0 560Q90 480 210 545T390 520V844H0z" fill="#D5EFD9"/><path d="M0 720Q130 640 250 700T390 690V844H0z" fill="#BFE6D3"/></svg>';

function start() {
  run++; B.style.background = '#FFE9DC'; show('start', `${hills}<div class="start"><img class="who" src="pic/rabbit.webp" alt=""><h1>كادي الحلوة</h1><button class="play" data-start aria-label="ابدئي">${I.play}</button></div>`);
  $.querySelector('[data-start]').onclick = () => {
    const hi = S.met ? 'hi2' : 'hi1'; S.met = true; save(); home(hi);
  };
}
function home(hi) {
  run++; if (full() && today() > S.lastDay && nextDay()) view = 0; view = view || S.day; const mine = view === S.day, d = C.days[view - 1], X = [73, 29, 70, 28, 60], Y = [9, 29.5, 50, 70.5, 91];
  const face = { letter: `<b class="ar ${d.n === 1 ? 'alif' : ''}">${d.letter.c}</b>`, number: `<b>${d.number.n}</b>`, color: svg('blob', d.color.hex), shape: svg(d.shape.id, '#fff'), homework: img('bag') };
  B.style.background = '#FFD3DF';
  show('home', `${hills}<div class="head"><div class="stars">${img('star')}<span data-stars>${S.stars}</span></div><div class="crown" data-crown>${crown(S.gems)}</div><div class="name">كادي الحلوة</div></div><div class="trail"><svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke-linecap="round"><path id="p1" vector-effect="non-scaling-stroke" stroke="#FFF7E8" stroke-width="30"/><path id="p2" vector-effect="non-scaling-stroke" stroke="#F2D9B8" stroke-width="5" stroke-dasharray="1 17"/></svg>${ST.map((s, i) => {
    const st = !mine || S.done.includes(s) ? 'done' : i === S.done.length ? 'now' : 'sleep'; return `<button class="st" data-station="${s}" data-state="${st}" aria-label="${s}" style="left:${X[i]}%;top:${Y[i]}%;--c:${s === 'color' ? '#FFFDF8' : TINT[s][0]};--d:${TINT[s][1]}">${face[s]}${st === 'done' ? img('star', 'got') : ''}</button>`; }).join('')}</div>${mine ? '' : `<button class="today" data-today aria-label="درس اليوم">${img('rabbit')}</button>`}`, 'home');
  if (!mine) $.querySelector('[data-today]').onclick = () => { view = 0; home(); };
  const path = X.slice(1).reduce((p, x, i) => `${p} C${X[i]} ${(Y[i] + Y[i + 1]) / 2 + 4} ${x} ${(Y[i] + Y[i + 1]) / 2 - 4} ${x} ${Y[i + 1]}`, `M${X[0]} ${Y[0]}`); for (const i of ['p1', 'p2']) document.getElementById(i).setAttribute('d', path);
  for (const b of $.querySelectorAll('[data-station]')) b.onclick = () => {
    if (b.dataset.state === 'sleep') { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = 'shake .45s'; say('lock'); return; }
    const s = b.dataset.station, day = view, again = b.dataset.state === 'done'; go(() => station(s, day, again));
  };
  for (const g of $.querySelectorAll('[data-gem][data-lit="1"]')) g.onclick = () => { view = +g.dataset.gem; home(); };
  const cr = $.querySelector('[data-crown]'); let t; cr.onpointerdown = () => { t = setTimeout(father, 3000); }; cr.onpointerup = cr.onpointercancel = cr.onpointerleave = () => clearTimeout(t);
  const more = mine && full() ? ['rest'] : mine ? ['go'] : []; ask(...(typeof hi === 'string' ? [hi] : []), ...more);
  for (const k of voices(d)) if (!TEST) clip(k);
}
const voices = d => [...C.voice.filter(v => !/^([lncst]\d|w-)/.test(v)), ...C.voice.filter(v => new RegExp(`^[lncst]${d.n}(-|$)`).test(v)), ...d.letter.pics.map(p => 'w-' + p), ...Array.from({ length: d.n }, (_, i) => 'n' + (i + 1))];

/* الأسئلة */
const CLASH = [['ب', 'ت', 'ث', 4], ['ج', 'ح', 'خ', 7]], NEAR = [['red', 'pink'], ['red', 'orange'], ['purple', 'blue']];
const AVOID = { green: ['apple', 'strawberry', 'lemon', 'carrot', 'orange', 'grapes'], yellow: ['tent', 'bag', 'car'], blue: ['car'], red: [], orange: [], purple: [], pink: [] };   // صور فيها جزء من لون السؤال
const okPair = (kind, a, b) => {
  if (a.n === b.n) return false;
  if (kind === 'letter') return !CLASH.some(g => g.includes(a.letter.c) && g.includes(b.letter.c) && S.day < g[3]);
  if (kind === 'color') return !NEAR.some(g => g.includes(a.color.id) && g.includes(b.color.id));
  if (kind === 'shape') return S.day >= 4 || !(['square', 'rectangle'].includes(a.shape.id) && ['square', 'rectangle'].includes(b.shape.id));
  return true;
};
/** أيام الخيارات الخاطئة: كلها متوافقة مع الصحيح وفيما بينها. */
const others = (kind, d, n) => { const o = []; for (const x of mix(C.days)) if (o.length < n && okPair(kind, d, x) && o.every(y => okPair(kind, x, y))) o.push(x); return o; };
const grp = (p, n) => `<div class="grp">${img(p).repeat(n)}</div>`;
const FACE = { letter: d => `<b class="ar ${d.n === 1 ? 'alif' : ''}">${d.letter.c}</b>`, number: d => `<b>${d.number.n}</b>`, color: d => svg('blob', d.color.hex), shape: d => svg(d.shape.id, '#3DBB8B') };
function question(kind, d, n, how = 'ask') {
  const k = KEY[kind] + d.n, o = others(kind, d, n - 1), all = [d, ...o]; let f = FACE[kind], say_ = [`${k}-ask`], top = '';
  if (how === 'first') { const p = x => rnd(x.letter.pics.filter(q => x === d || !(q === 'snake' && d.letter.c === 'ح'))); f = x => img(p(x)); say_ = [`${k}-first`]; }
  if (how === 'group') f = x => grp(d.number.pic, x.number.n);
  if (how === 'many') { say_ = ['many']; top = grp(d.number.pic, d.n); }
  if (how === 'same') { say_ = ['same']; top = svg('blob', d.color.hex); f = x => img(rnd(x === d ? x.color.pics : x.color.pics.filter(q => !AVOID[d.color.id].includes(q)))); all.splice(1, 9, ...mix(C.days).filter(x => okPair('color', d, x) && x.color.pics.some(q => !AVOID[d.color.id].includes(q))).slice(0, n - 1)); }
  if (how === 'find') { say_ = ['find']; top = svg(d.shape.id, '#F7A928'); }
  return { key: k, say: say_, top, yes: kind === 'letter' && how === 'ask' ? `${k}-yes` : '', opts: mix(all.map(x => ({ html: f(x), ok: x === d }))) };
}
async function choose(q, step, of) {
  room('choose', step, of, `${q.top ? `<div class="ask">${q.top}</div>` : ''}<div class="opts">${q.opts.map(o => `<button class="ch" data-choice data-ok="${+o.ok}">${o.html}</button>`).join('')}</div>`);
  const bs = [...$.querySelectorAll('[data-choice]')], good = bs.find(b => b.dataset.ok === '1'); let miss = 0; ask(...q.say);
  await H(new Promise(done => { for (const b of bs) b.onclick = () => {
    if (b.classList.contains('no') || good.classList.contains('yes')) return;
    if (b === good) { b.classList.remove('hint'); b.classList.add('yes'); done(); return; }
    b.classList.add('no'); if (!miss++) { S.miss[q.key] = (S.miss[q.key] || 0) + 1; save(); say(rnd(['no1', 'no2']), ...q.say); } else { good.classList.add('hint'); say('no3'); }
  }; }));
  if (!miss && S.miss[q.key]) { if (!--S.miss[q.key]) delete S.miss[q.key]; save(); }
  await H(say(q.yes && !miss ? q.yes : praise())); await H(wait(350));
}

/* المسح بالإصبع: الحرف والرقم والشكل والبالون */
function cover(box, color, make, onDone, need = .8) {
  const dpr = Math.min(devicePixelRatio || 1, 2.5), css = Math.round(Math.min(innerWidth * .88, innerHeight * .6, 460)), N = Math.round(css * dpr), mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; };
  const cv = mk(), mask = mk(), ink = mk(), g = cv.getContext('2d'), m = mask.getContext('2d'), k = ink.getContext('2d'), R = N * .075; cv.dataset.cover = ''; cv.style.width = cv.style.height = css + 'px'; box.prepend(cv);
  make(m, N); const px = m.getImageData(0, 0, N, N).data, step = Math.max(4, Math.round(N / 46)), dots = []; for (let y = step >> 1; y < N; y += step) for (let x = step >> 1; x < N; x += step) if (px[(y * N + x) * 4 + 3] > 128) dots.push([x, y, 0]);
  let last = null, done = false, hit = 0;
  const tint = (c, a) => { const t = mk(), q = t.getContext('2d'); q.drawImage(mask, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = c; q.globalAlpha = a; q.fillRect(0, 0, N, N); return t; }, pale = tint('#fff', 1);
  const draw = () => { g.clearRect(0, 0, N, N); g.save(); g.shadowColor = '#4a254533'; g.shadowBlur = N * .012; g.shadowOffsetY = N * .008; g.drawImage(pale, 0, 0); g.restore(); g.drawImage(ink, 0, 0); };
  const finish = () => { if (done) return; done = true; k.globalCompositeOperation = 'source-over'; k.drawImage(tint(color, 1), 0, 0); draw(); box.classList.add('full'); box.querySelector('.hand')?.remove(); onDone(); };
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * N, (e.clientY - r.top) / r.height * N]; };
  const line = (a, b) => {
    k.globalCompositeOperation = 'source-over'; k.strokeStyle = color; k.lineWidth = R * 2; k.lineCap = 'round'; k.beginPath(); k.moveTo(...a); k.lineTo(b[0] + .01, b[1]); k.stroke(); k.globalCompositeOperation = 'destination-in'; k.drawImage(mask, 0, 0); draw();
    const vx = b[0] - a[0], vy = b[1] - a[1], L = vx * vx + vy * vy || 1; for (const d of dots) if (!d[2]) { const t = Math.max(0, Math.min(1, ((d[0] - a[0]) * vx + (d[1] - a[1]) * vy) / L)); if (Math.hypot(d[0] - a[0] - t * vx, d[1] - a[1] - t * vy) < R) { d[2] = 1; hit++; } }
    if (hit > dots.length * need) finish();
  };
  cv.onpointerdown = e => { if (done) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch {} box.querySelector('.hand')?.remove(); last = at(e); line(last, last); }; cv.onpointermove = e => { if (!last || done) return; const p = at(e); line(last, p); last = p; }; cv.onpointerup = cv.onpointercancel = () => { last = null; };
  if (TEST) window.__cover = finish; draw();
}
const glyphMask = t => (m, N) => { m.textBaseline = 'alphabetic'; m.direction = 'rtl'; let f = N * .7; m.font = `800 ${f}px Ar`; let b = m.measureText(t); const w = b.actualBoundingBoxLeft + b.actualBoundingBoxRight, h = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent; f *= Math.min(N * .84 / w, N * .84 / h); m.font = `800 ${f}px Ar`; b = m.measureText(t); m.textAlign = 'start'; m.fillText(t, N / 2 + (b.actualBoundingBoxLeft - b.actualBoundingBoxRight) / 2, N / 2 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2); };
const pathMask = id => (m, N) => { m.save(); m.translate(N * .06, N * .06); m.scale(N * .0088, N * .0088); m.fill(new Path2D(P[id])); m.restore(); };
const pad = (scr, step, of, color, make, id) => { room(scr, step, of, `<div class="pad">${img('hand', 'hand')}</div>`); const p = new Promise(r => cover($.querySelector('.pad'), color, make, r, id === 'paint' ? .6 : .8)); ask(id); return H(p); };

/* المحطات */
const pics = (room, html) => { room.insertAdjacentHTML('beforeend', html); };
const WATCH = {
  async letter(d) { const r = room('watch', 1, 5, `<div class="glyph">${d.letter.c}</div>`), v = ask(`l${d.n}-in`); await H(wait(3200)); pics(r, img(d.letter.pics[0], 'pic pop')); await H(v); },
  async number(d) { const r = room('watch', 1, 5, '<div class="items"></div>'), b = r.firstChild; replay = () => {}; for (let i = 1; i <= d.n; i++) { b.insertAdjacentHTML('beforeend', `<div class="tap pop">${img(d.number.pic)}</div>`); await H(say('n' + i)); } r.insertAdjacentHTML('afterbegin', `<div class="glyph" style="font-size:min(44vw,24dvh);line-height:1">${d.n}</div>`); await H(ask(`n${d.n}-in`)); },
  async color(d) { const r = room('watch', 1, 4, `<div class="disc pop" style="background:none">${svg('blob', d.color.hex)}</div>`), v = ask(`c${d.n}-in`); r.firstChild.firstChild.style.cssText = 'width:100%;height:100%'; await H(wait(2300)); B.style.background = d.color.hex; r.innerHTML = `<div class="disc pop">${img({ red: 'apple', yellow: 'banana', blue: 'whale', green: 'frog', orange: 'carrot', purple: 'grapes', pink: 'bag' }[d.color.id], 'pic')}</div>`; await H(v); paint('color'); },
  async shape(d) { const r = room('watch', 1, 4, `<svg viewBox="-4 -4 108 108" style="width:min(58vw,34dvh);height:min(58vw,34dvh);flex:none"><path d="${P[d.shape.id]}" pathLength="100" fill="#3DBB8B" fill-opacity="0" stroke="#24906A" stroke-width="7" stroke-linejoin="round" stroke-dasharray="100" stroke-dashoffset="100" style="animation:draw 1.5s ease-in-out forwards;transition:fill-opacity .5s"/></svg>`), v = ask(`s${d.n}-in`); await H(wait(1600)); r.querySelector('path').setAttribute('fill-opacity', 1); if (d.shape.pic) { await H(wait(500)); pics(r, img(d.shape.pic, 'pic pop')); } await H(v); },
};
async function tapAll(html, few, step, of, first, onTap) {
  room('touch', step, of, `<div class="items ${few ? 'few' : ''}">${html}</div>`); const bs = [...$.querySelectorAll('[data-tap]')]; let n = 0; ask(first);
  await H(new Promise(done => { for (const b of bs) b.onclick = async () => { const fresh = !b.dataset.tapped; if (fresh) { b.dataset.tapped = '1'; n++; } else { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; } const all = n === bs.length, v = onTap(b, n, fresh); if (fresh && all) { await v; done(); } }; }));
  await H(wait(250)); await H(say(praise()));
}
const TOUCH = {
  letter: d => tapAll(d.letter.pics.map(p => `<button class="tap" data-tap="${p}">${img(p)}</button>`).join(''), true, 2, 5, 'tap', b => say('w-' + b.dataset.tap)),
  number: d => tapAll(`<button class="tap" data-tap>${img(d.number.pic)}</button>`.repeat(d.n), d.n < 3, 2, 5, 'count', (b, n, fresh) => { if (fresh) b.insertAdjacentHTML('beforeend', `<b>${b.dataset.no = n}</b>`); return say('n' + b.dataset.no); }),
  color: async d => { await pad('touch', 2, 4, d.color.hex, pathMask('balloon'), 'paint'); await H(say(`c${d.n}`, praise())); },
  shape: async d => { await pad('touch', 2, 4, '#3DBB8B', pathMask(d.shape.id), 'paint'); await H(say(`s${d.n}`, praise())); },
};
const HOW = { letter: ['ask', 'ask', 'first'], number: ['ask', 'group', 'many'], color: ['ask', 'ask', 'same'], shape: ['ask', 'ask', 'find'] };
async function station(s, day, again) {
  const d = C.days[day - 1]; paint(s); if (s === 'homework') { await homework(d, again); } else {
    if (again) { room('watch', 0, 5, `<div class="glyph">${''}</div>`); await H(say('again')); }
    await WATCH[s](d); await H(wait(300)); await TOUCH[s](d); let at = 3; const of = s === 'letter' || s === 'number' ? 5 : 4;
    if (of === 5) { await pad('trace', at++, 5, TINT[s][0], glyphMask(s === 'letter' ? d.letter.c : String(d.n)), 'trace'); await H(say(s === 'letter' ? `l${d.n}-yes` : `n${d.n}`)); await H(wait(200)); }
    for (let i = 0; i < 3; i++) await choose(question(s, d, i ? 3 : 2, HOW[s][i]), at + (i > 1), of);
  }
  await reward(s, again);
}
async function homework(d) {
  room('watch', 0, 6, `<div class="disc pop">${img('bag', 'pic')}</div>`); await H(ask('hw', 'hwq'));
  const kinds = mix(['letter', 'number', 'color', 'shape']), old = k => { const m = C.days.filter(x => x.n !== d.n && x.n <= Math.max(S.day, d.n) && S.miss[KEY[k] + x.n]); const b = C.days.filter(x => x.n < d.n); return rnd(m.length ? m : b.length ? b : [d]); };
  for (let i = 0; i < 4; i++) await choose(question(kinds[i], i < 2 ? d : old(kinds[i]), i ? 3 : 2), i + 1, 6);
  const t = `t${d.n}`; room('task', 5, 6, `<div class="disc pop">${img(d.task.pic, 'pic')}</div><button class="big wait" data-done aria-label="انتهيت">${I.ok}</button>`, 'task');
  const b = $.querySelector('[data-done]'), p = new Promise(r => { b.onclick = r; }), r = run; ask('task', t, 'done').then(() => { if (r === run) b.classList.remove('wait'); }); setTimeout(() => { if (r === run) b.classList.remove('wait'); }, TEST ? 30 : 14000);
  replay = () => { say(t, 'done'); }; await H(p); await H(say(praise()));
}
async function reward(s, again) {
  const first = !again && !S.done.includes(s); if (first) { S.done.push(s); S.stars++; if (full()) { S.gems = Math.max(S.gems, S.day); S.lastDay = today(); } save(); }
  B.style.background = '#FFF0D0'; show('star', `<div class="room"><img class="win" src="pic/star.webp" alt=""></div>`);
  await H(say(first ? 'star' : praise())); $.querySelector('.win').classList.add('away'); await H(wait(650));
  if (first && full()) await (S.day === C.days.length ? grand() : jewel()); view = 0; home();
}
async function jewel() { B.style.background = '#FFDDE7'; room('gem', 0, 0, `<div class="crown">${crown(S.gems, S.day)}</div><div class="name">كادي الحلوة</div>`, 'cele'); await H(ask('day')); await H(wait(900)); }
async function grand() {
  B.style.background = '#FFDDE7'; const r = room('crown', 0, 0, `<div class="queen"><img class="who" src="pic/rabbit.webp" alt=""><div class="crown">${crown(7)}</div></div><div class="name">الأميرة كادي</div>`, 'cele');
  for (let i = 0; i < 26; i++) r.insertAdjacentHTML('beforeend', `<i class="bit" style="left:${Math.random() * 97}%;background:${C.days[i % 7].color.hex};animation-duration:${3 + Math.random() * 3}s;animation-delay:-${Math.random() * 5}s"></i>`);
  await H(ask('day', 'crown')); await H(wait(4000));
}

/* ركن الأب: ضغط التاج 3 ثوانٍ */
function father() {
  cut(); const nm = k => { const d = C.days[k.slice(1) - 1]; return { l: `حرف ${d.letter.c}`, n: `الرقم ${d.n}`, c: `اللون ${CNAME[d.color.id]}`, s: `الشكل ${SNAME[d.shape.id]}` }[k[0]]; }, m = Object.keys(S.miss), can = full() && S.day < C.days.length;
  const e = document.createElement('div'); e.className = 'dad'; e.dataset.father = '';
  e.innerHTML = `<div><h2>ركن الأب</h2><p>اليوم ${S.day} من ${C.days.length}، أنهت ${S.done.length} من ${ST.length} محطات.</p><p>النجوم: ${S.stars}. الجواهر: ${S.gems}.</p><p>${m.length ? 'تحتاج مراجعة: ' + m.map(nm).join('، ') + '. يعيدها البرنامج في الواجب وحده.' : 'لا شيء يحتاج مراجعة.'}</p><button class="main" data-next-day ${can ? '' : 'disabled'}>افتح اليوم التالي الآن</button><button data-reset>ابدأ من جديد</button><button data-close>إغلاق</button></div>`;
  $.append(e); e.querySelector('[data-close]').onclick = () => home(); e.querySelector('[data-next-day]').onclick = () => { nextDay(); view = 0; home(); };
  const z = e.querySelector('[data-reset]'); let sure = 0; z.onclick = () => { if (!sure++) { z.textContent = 'اضغط مرة ثانية لمسح كل النجوم'; return; } S = { ...ZERO, done: [], miss: {} }; save(); view = 0; start(); };
}

for (const t of ['gesturestart', 'contextmenu', 'dblclick', 'selectstart']) document.addEventListener(t, e => e.preventDefault());
document.addEventListener('touchmove', e => { if (!e.target.closest?.('.dad')) e.preventDefault(); }, { passive: false });
(async () => {
  C = await (await fetch('content.json')).json(); load(); if (full() && today() > S.lastDay) nextDay();
  try { await Promise.race([document.fonts.load('800 80px Ar', 'أبت123'), new Promise(r => setTimeout(r, 2500))]); } catch {}
  start(); addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  // بقيت مفتوحة إلى الغد؟ يفتح اليوم الجديد وحده
  document.addEventListener('visibilitychange', () => { if (!document.hidden && B.dataset.screen === 'home' && full() && today() > S.lastDay && nextDay()) { view = 0; start(); } });
  if (!TEST && 'serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); navigator.storage?.persist?.(); }
})();

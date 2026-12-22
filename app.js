{
const $ = id => document.getElementById(id);

// ---------- topics: [key in cards.js, button, impact heading, icon] ----------
const TOPICS = [
  ['day', 'The day ahead', 'What I foresee for your day', S(22,22,21,'g o',10,.7)],
  ['love', 'Matters of the heart', 'What I foresee for your heart', heart(22,21,.44,'g o')],
  ['work', 'Work and studies', 'What I foresee for your work and studies', P('M5 15H39V37H5ZM15 15V7H29V15','g o')],
  ['money', 'Money and fortune', 'What I foresee for your fortune', C(22,22,17,'g o')+S(22,22,9,'k')],
  ['friends', 'Friends and companions', 'What I foresee for your friendships', C(14,15,8,'g o')+C(30,15,8,'g o')+P('M4 38Q14 20 22 34Q30 20 40 38Z','g o')]
];
const YEAR_ICON = P('M5 9H39V39H5Z','g o')+P('M5 18H39M14 4V11M30 4V11','sk')+S(22,28,7,'k');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const ROMAN = ['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];

// ---------- card faces ----------
// gold leaf corners over the picture
const CORNERS = [[16,46,1,1],[204,46,-1,1],[16,281,1,-1],[204,281,-1,-1]].map(([x,y,a,b]) => T(`translate(${x} ${y}) scale(${a} ${b})`, P('M0 0H34Q30 10 18 10Q10 10 10 18Q10 30 0 34Z','g')+C(9,9,3,'k'))).join('');
const front = n => {
  const name = CARDS[n].name;
  return `<svg viewBox="0 0 220 340" role="img" aria-label="${name} card">${R(2,2,216,336,'g',14)}${R(7,7,206,326,'w',10)}<svg x="16" y="46" width="188" height="235" viewBox="0 0 200 250">${R(0,0,200,250,ART[n][0])}${ART[n][1]}</svg><path fill="none" stroke="#b98a34" stroke-width="2" d="M13 13H207V327H13ZM16 46H204V281H16Z"/>${CORNERS}<g fill="#6b4513" font-family="Cinzel,Georgia,serif" font-weight="700" text-anchor="middle"><text x="110" y="37" font-size="20">${n < 22 ? ROMAN[n] : (n-22)%14 < 10 ? ROMAN[(n-22)%14+1] : '\u2726'}</text><text x="110" y="310" font-size="${name.length>17&&n>21?14:name.length>15?15.5:name.length>12?18:21}">${name}</text></g></svg>`;
};
const backArt = R(2,2,216,336,'g',14)+R(7,7,206,326,'w',10)+'<path fill="none" stroke="#b98a34" stroke-width="2" d="M14 14H206V326H14Z"/>'
  +S(110,170,94,'g',24,.7)+C(110,170,60,'w')+'<circle cx="110" cy="170" r="55" fill="none" stroke="#b98a34" stroke-width="2"/>'
  +P('M62 170Q110 124 158 170Q110 216 62 170Z','g')+P('M72 170Q110 136 148 170Q110 204 72 170Z','w')+C(110,170,17,'g')+C(110,170,7,'k')+C(115,165,3,'w')
  +[[110,50],[110,290]].map(([x,y])=>S(x,y,20,'g',4,.3)).join('')
  +[[14,14,1,1],[206,14,-1,1],[14,326,1,-1],[206,326,-1,-1]].map(([x,y,a,b])=>T(`translate(${x} ${y}) scale(${a} ${b})`,'<path fill="none" stroke="#b98a34" stroke-width="2.6" stroke-linecap="round" d="M8 70C10 40 34 44 32 60C30 70 18 68 21 59M70 8C40 10 44 34 60 32C70 30 68 18 59 21M10 10C24 14 34 26 38 40"/>'+C(12,12,5,'g'))).join('');
const back = `<svg viewBox="0 0 220 340" aria-hidden="true">${backArt}</svg>`;
// the fan shows the back 78 times, so there it is one shared picture
const backPic = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 340" width="440" height="680"><defs><linearGradient id="au" x2="1" y2="1"><stop offset="0" stop-color="#fbe7ae"/><stop offset=".5" stop-color="#d4a243"/><stop offset="1" stop-color="#a06f22"/></linearGradient></defs><style>.g{fill:url(#au)}.w{fill:#fffaf1}.k{fill:#4b3014}</style>${backArt}</svg>`], {type:'image/svg+xml'}));


// ---------- the magic circle ----------
const ring = `<svg viewBox="-200 -200 400 400" aria-hidden="true"><g fill="none" stroke="#c6912f" stroke-width="2">${[194,184,150,96].map(r=>`<circle r="${r}"/>`).join('')}${[0,30,60].map(a=>`<path transform="rotate(${a})" stroke-width="1.5" d="M0-150L130 75H-130ZM0 150L-130-75H130Z"/>`).join('')}${Array.from({length:72},(_,i)=>`<path transform="rotate(${i*5})" d="M0-184V${i%6?-177:-168}"/>`).join('')}<circle r="189" stroke="#fffaf1" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 11"/></g>${Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30}) translate(0 -150)"><circle r="13" fill="#fffaf1" stroke="#c6912f" stroke-width="2"/>${S(0,0,10,'g',i%2?4:6,i%2?.3:.5)}</g>`).join('')}</svg>`;
document.querySelectorAll('.halo').forEach(e => e.innerHTML = ring);
document.querySelectorAll('.wings').forEach(e => e.innerHTML = WINGS);
document.querySelector('.stage .ring').innerHTML = ring;
const topicButton = (key, label, icon) => `<button data-t="${key}"><svg viewBox="-3 -3 50 50" aria-hidden="true">${icon}</svg>${label}</button>`;
$('topics').innerHTML = TOPICS.map((t,i) => topicButton(i, t[1], t[3])).join('');
$('start').innerHTML = topicButton('day', 'The day ahead', TOPICS[0][3]) + topicButton('year', 'The year ahead', YEAR_ICON);
$('cloth').innerHTML = ring;
// his throne
$('throne').innerHTML = `<svg viewBox="0 0 400 620" aria-hidden="true"><path class="g" stroke="#8a5f1e" stroke-width="3" d="M52 620V210C52 120 110 92 150 74C170 64 186 44 200 12C214 44 230 64 250 74C290 92 348 120 348 210V620Z"/><path fill="#f7ead0" stroke="#a06f22" stroke-width="3" d="M80 620V214C80 146 126 122 160 106C178 98 192 86 200 72C208 86 222 98 240 106C274 122 320 146 320 214V620Z"/><path fill="none" stroke="#d4a243" stroke-width="2.5" d="M96 620V220C96 160 134 138 168 122C184 114 194 104 200 96C206 104 216 114 232 122C266 138 304 160 304 220V620"/>${[250,330,410,490].map(y => [125,200,275].map((x,i) => S(x, y+(i%2)*40, 12, 'g', 4, .35)).join('')).join('')}${[[52,196],[348,196]].map(([x,y]) => C(x,y,17,'g')+C(x,y,8,'w')).join('')}${S(200,16,30,'g',8,.5)}${C(200,16,9,'w')}</svg>`;

// ---------- shared ----------
// st: v = screen, ask = 'day' or 'year', t = topic, c = card number, r = reversed
let st = {v:'home', ask:'day', t:-1, c:-1, r:false}, deal = [], timer;
// ---------- the table ----------
// First you face him (talk). Then the camera sweeps down until there is only the table (over).
const TILT = 1600, CHEST = .915;
const seat = over => {
  const scene = $('scene');
  if (scene.hidden) return;
  const W = scene.clientWidth, H = scene.clientHeight, slim = W < 760;
  const d = Math.min(W*.98, H*.92);                                    // the table's real size
  const s = over ? 1 : Math.min(W*2.4, H*2.1) / d, deg = over ? 6 : 75;
  const r = d*s/2, a = deg*Math.PI/180, far = r*Math.cos(a)*TILT/(TILT + r*Math.sin(a));
  const line = H*(slim ? .57 : .67);                                  // where the table crosses his waist
  const full = Math.min((line - (slim ? 118 : 48))/CHEST, W*1.42), w = full*930/800;
  const set = (k, v) => scene.style.setProperty(k, v);
  set('--d', d + 'px'); set('--cx', W/2 + 'px'); set('--cy', (over ? H*(slim ? .53 : .5) : line + far) + 'px'); set('--deg', deg + 'deg'); set('--s', s);
  set('--full', full + 'px'); set('--hx', W/2 - w*.495 + 'px'); set('--hy', (over ? -full*1.5 : line + 4 - full*CHEST) + 'px');
  scene.classList.toggle('up', !!over);
  scene.classList.toggle('pick', st.v === 'table');
  document.body.dataset.cam = over ? 'table' : 'face';
  $('spread').inert = st.v !== 'table';
};

// ---------- he speaks ----------
const LINES = {
  day: 'Ah, so it is this day you wish to know. Seventy-eight cards lie upon my table, and one of them is yours. Quiet your mind, then come and choose it.',
  year: 'The whole year, then. How bold of you. Tell me the day you were born, and I shall find the card that rules your year. Come closer.'
};
const face = new Image(), lips = new Image(), pen = $('bust').getContext('2d');
let mouth = 0, lids = 0, voice, wink, lazy;
// talk.webp: four mouths (180 x 130) on top, two blinks (140 x 60) below
const paintFace = () => {
  if (!face.complete || !face.naturalWidth) return;
  pen.clearRect(0,0,930,800);
  pen.drawImage(face, 0, 0);
  if (!lips.complete || !lips.naturalWidth) return;
  const patch = (...p) => { pen.clearRect(p[4],p[5],p[6],p[7]); pen.drawImage(lips, ...p); };
  if (lids) patch((lids-1)*140, 130, 140, 60, 445, 118, 140, 60);
  if (mouth > .01) {
    // melt one mouth shape into the next, so it never jumps
    const m = Math.floor(mouth), f = mouth - m;
    patch(m*180, 0, 180, 130, 415, 175, 180, 130);
    if (f > .01) { pen.globalAlpha = f; pen.drawImage(lips, (m+1)*180, 0, 180, 130, 415, 175, 180, 130); pen.globalAlpha = 1; }
  }
};
face.onload = lips.onload = paintFace;
face.src = 'seated.webp'; lips.src = 'talk.webp';
const hush = () => { clearTimeout(voice); cancelAnimationFrame(lazy); clearTimeout(wink); mouth = lids = 0; paintFace(); };
const blink = () => {
  [[1,0],[2,45],[1,125],[0,170]].forEach(([l,t]) => setTimeout(() => { lids = l; paintFace(); }, t));
  wink = setTimeout(blink, 2200 + Math.random()*2600);
};
const speak = text => {
  hush();
  $('words').innerHTML = text.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const words = [...$('words').children];
  $('speech').classList.toggle('done', FX.still);
  if (FX.still) return words.forEach(w => w.className = 'on');
  wink = setTimeout(blink, 1500);
  let i = 0, talking = false;
  const next = () => {
    const w = words[i++];
    if (!w) { talking = false; $('speech').classList.add('done'); return; }
    w.className = 'on';
    talking = true;
    const end = /[.!?]$/.test(w.textContent);
    if (end) talking = false;
    voice = setTimeout(next, end ? 900 : /,$/.test(w.textContent) ? 480 : 240);
  };
  // his mouth drifts slowly and barely opens. It does not follow the words, he is far too relaxed for that
  let from = 0, to = 0, t0 = 0, len = 1;
  const drift = t => {
    const p = Math.min(1, (t - t0)/len);
    if (p >= 1) {
      from = to; t0 = t;
      to = !talking ? 0 : from > .5 ? Math.random()*.25 : .8 + Math.random()*1.1;
      len = 380 + Math.random()*260;
    }
    const m = from + (to - from)*(p >= 1 ? 0 : p*p*(3 - 2*p));
    if (Math.abs(m - mouth) > .004) { mouth = m; paintFace(); }
    lazy = requestAnimationFrame(drift);
  };
  lazy = requestAnimationFrame(drift);
  voice = setTimeout(next, 900);
};
const talk = (ask, focus) => { st.ask = ask; show('talk', focus); speak(LINES[ask]); };
// a tap sends the camera from his face down to the table
const approach = () => {
  if (st.ask === 'day') return table(true);
  if ($('scene').classList.contains('up')) return;
  if (FX.still) return year(true);
  hush(); seat(true);
  timer = setTimeout(() => year(true), 2300);
};
// each screen is a step in the browser's history, so the phone's own back button works too
const DEPTH = {home:0, talk:1, table:2, year:2, read:3}, PATH = ['home','talk','table'];
let depth = 0, canTrack = true;
try { history.replaceState({v:'home'}, ''); } catch { canTrack = false; }
const track = v => {
  const d = DEPTH[v];
  try {
    if (canTrack && d > depth) for (let i = depth+1; i <= d; i++) history.pushState({v: i === d ? v : PATH[i]}, '');
    else if (canTrack && d < depth) history.go(d - depth);
  } catch { canTrack = false; }
  depth = d;
};
const show = (v, focus) => {
  clearTimeout(timer);
  $('spell')?.remove();
  if (v !== st.v) document.body.className = 'go';
  st.v = v;
  $('goback').hidden = v === 'home';
  track(v);
  $('home').hidden = v !== 'home';
  $('scene').hidden = v !== 'talk' && v !== 'table';
  if (v !== 'talk') hush();
  $('read').hidden = v !== 'read';
  $('year').hidden = v !== 'year';
  seat(v === 'table');
  if ($('scene').hidden) document.body.dataset.cam = '';
  scrollTo(0,0);
  if (focus) $({home:'h-home', talk:'words', table:'say', read:'name', year:'h-year'}[v]).focus({preventScroll:true});
};
// shuffle the deck; every card has a 50/50 chance of landing reversed
const shuffled = without => {
  const d = CARDS.map((_,i) => i).filter(i => i !== without);
  for (let i = d.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [d[i],d[j]] = [d[j],d[i]]; }
  return d.map(n => ({n, r: Math.random() < .5}));
};
const side = (n, r) => CARDS[n][r ? 'reversed' : 'upright'];
const title = (n, r) => CARDS[n].name + (r ? ', reversed' : '');

// ---------- daily reading ----------
const fan = $('spread');
// two rings of cards: 46 outside, 32 inside
const OUT = 46;
const place = i => i < OUT ? [i/OUT*360, .392] : [(i-OUT+.5)/(78-OUT)*360, .232];
const deck = () => {
  deal = shuffled(-1);
  fan.className = '';
  fan.innerHTML = deal.map((_,i) => { const [a, r] = place(i); return `<button data-i="${i}" tabindex="${i?-1:0}" aria-label="Face-down card ${i+1} of ${deal.length}" style="--a:${a.toFixed(2)}deg;--r:${r};--i:${i < OUT ? i : (i-OUT)*1.4}"><img src="${backPic}" alt="" draggable="false"></button>`; }).join('');
};
const lay = focus => { deck(); show('table', focus); };
// back to the same cards you were choosing from
const table = focus => { fan.className = 'dealt'; show('table', focus); };
const read = focus => {
  const s = side(st.c, st.r);
  $('card').innerHTML = `<div class="${st.r?'rev':''}">${front(st.c)}</div>`;
  $('name').textContent = title(st.c, st.r);
  $('key').textContent = s.keywords;
  $('book').textContent = s.book;
  $('mean').textContent = s.meaning;
  answer();
  show('read', focus);
};
// the part of life you asked about
const answer = () => {
  const t = TOPICS[st.t];
  [...$('topics').children].forEach((b,i) => b.setAttribute('aria-pressed', i === st.t));
  $('answer').hidden = !t;
  if (!t) return;
  $('about').textContent = t[2];
  $('msg').textContent = side(st.c, st.r).impact[t[0]];
  $('todo').textContent = CARDS[st.c].todo;
};

// ---------- yearly reading ----------
const now = new Date();
// late in the year, people want the next one
let yr = {m:0, d:0, y: now.getFullYear() + (now.getMonth() > 9 ? 1 : 0), deals:{}}, sel = -1;
try {
  const s = JSON.parse(localStorage.getItem('tarot-year'));
  if (s) yr = {...yr, m:s.m|0, d:s.d|0, deals:s.deals||{}};
} catch {}
const save = () => { try { localStorage.setItem('tarot-year', JSON.stringify(yr)); } catch {} };
const opts = (list, first) => (first ? `<option value="0">${first}</option>` : '') + list.map(([v,l]) => `<option value="${v}">${l}</option>`).join('');
const days = m => m ? new Date(2024, m, 0).getDate() : 31;   // 2024 is a leap year, so 29 February works

// Year card: birth month + birth day + the digits of the year. Over 22, add the digits again. 22 is The Fool.
const yearCard = (m, d, y) => {
  const digits = String(y).split('');
  let n = m + d + digits.reduce((a,b) => a + +b, 0);
  let math = `${m} + ${d} + ${digits.join(' + ')} = ${n}`;
  while (n > 22) { const p = String(n).split(''); n = p.reduce((a,b) => a + +b, 0); math += `, then ${p.join(' + ')} = ${n}`; }
  return {n: n === 22 ? 0 : n, math};
};
const months = () => {
  yr.deals[yr.y] ??= shuffled(-1).slice(0,12).map(c => ({...c, open:false}));
  const cards = yr.deals[yr.y];
  $('months').innerHTML = cards.map((c,i) => `<button data-i="${i}" aria-pressed="${i===sel}" aria-label="${MONTHS[i]}: ${c.open ? title(c.n,c.r) : 'face-down card'}"><span class="${c.open&&c.r?'rev':''}">${c.open ? front(c.n) : back}</span>${MONTHS[i]}</button>`).join('');
  $('flipall').hidden = cards.every(c => c.open);
  const c = cards[sel];
  $('mread').hidden = !c;
  if (c) {
    const s = side(c.n, c.r);
    $('mread').innerHTML = '<h3></h3><p style="font-weight:600"></p><p></p><p class="src"></p>';
    const [h,k,m,b] = $('mread').children;
    h.textContent = `${MONTHS[sel]} ${yr.y}: ${title(c.n, c.r)}`;
    k.textContent = s.keywords;
    m.textContent = s.meaning;
    b.textContent = 'In the words of my old book: ' + s.book;
  }
};
const year = focus => {
  yr.d = Math.min(yr.d, days(yr.m));
  $('bm').value = yr.m;
  $('bd').innerHTML = opts(Array.from({length:days(yr.m)}, (_,i) => [i+1,i+1]), 'Day');
  $('bd').value = yr.d;
  $('by').value = yr.y;
  const ready = yr.m && yr.d;
  $('ycard').hidden = !ready;
  if (ready) {
    const {n, math} = yearCard(yr.m, yr.d, yr.y), c = CARDS[n];
    $('ypic').innerHTML = front(n);
    $('yname').textContent = `${c.name} ${/^The Lovers/.test(c.name) ? 'rule' : 'rules'} your ${yr.y}`;
    $('ymsg').textContent = c.year;
    $('ybook').textContent = c.upright.book;
    $('ymean').textContent = c.upright.meaning;
    $('ymath').textContent = `How I found it: ${math}${n ? '' : ' (22 is The Fool)'}. We readers add the month and day of your birth to the digits of the year. Some of us reduce the sum a little differently.`;
  }
  months();
  save();
  if (st.v !== 'year' || focus) show('year', focus);
};
$('bm').innerHTML = opts(MONTHS.map((m,i) => [i+1,m]), 'Month');
$('by').innerHTML = opts([0,1].map(i => now.getFullYear()+i).map(y => [y,y]));

// ---------- buttons ----------
$('topics').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  st.t = +b.dataset.t;
  answer();
  $('answer').classList.remove('new'); void $('answer').offsetWidth; $('answer').classList.add('new');
  $('answer').scrollIntoView({block:'center', behavior: FX.still ? 'auto' : 'smooth'});
});
$('start').addEventListener('click', e => { const b = e.target.closest('button'); if (b) talk(b.dataset.t, true); });
$('scene').addEventListener('click', () => { if (st.v === 'talk') approach(); });
$('readyear').addEventListener('click', () => talk('year', true));
// the spell: the card flies to the middle, light spirals in, it spins open, then a flash of gold
const cast = (c, from) => {
  const done = () => {
    clearTimeout(timer); FX.end();
    $('spell')?.remove();
    st.c = c.n; st.r = c.r; st.t = -1; read(true);
  };
  if (FX.still) return done();
  const el = document.createElement('div'), x = innerWidth/2, y = innerHeight/2;
  el.id = 'spell';
  el.style.setProperty('--fx', from.left + from.width/2 - x + 'px');
  el.style.setProperty('--fy', from.top + from.height/2 - y + 'px');
  el.innerHTML = `<div class="ring">${ring}</div><div class="ring b">${ring}</div><div class="hold"><div class="turn"><div class="${c.r?'rev':''}">${front(c.n)}</div><div class="back">${back}</div></div></div>`;
  document.body.append(el);
  FX.cast(x, y, 2.5);
  const flash = () => {
    FX.burst(x, y);
    $('flash').className = ''; void $('flash').offsetWidth; $('flash').className = 'go';
    timer = setTimeout(done, 360);
  };
  timer = setTimeout(flash, 3000);
  el.addEventListener('click', () => { clearTimeout(timer); flash(); }, {once:true});
};
addEventListener('resize', () => seat(st.v === 'table'));
fan.addEventListener('keydown', e => {
  const all = [...fan.children], n = all.length, i = all.indexOf(document.activeElement), to = {ArrowLeft:(i+n-1)%n, ArrowRight:(i+1)%n, Home:0, End:n-1}[e.key];
  if (i < 0 || to === undefined) return;
  e.preventDefault();
  all[i].tabIndex = -1; all[to].tabIndex = 0; all[to].focus();
});
fan.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || st.v !== 'table' || fan.className === 'done') return;
  const box = b.getBoundingClientRect();
  fan.className = 'done';
  cast(deal[+b.dataset.i], box);
});
$('shuffle').addEventListener('click', () => lay());
$('again').addEventListener('click', () => lay(true));
$('goback').addEventListener('click', () => st.v === 'read' ? table(true) : st.v === 'talk' ? show('home', true) : talk(st.ask, true));
addEventListener('popstate', e => {
  const v = e.state?.v || 'home';
  if (DEPTH[v] === depth) return;   // our own step back
  depth = DEPTH[v];
  if ($('spell')) FX.end();
  if (v === 'talk') talk(st.ask, true); else if (v === 'table') table(true); else if (v === 'year') year(true); else if (v === 'read' && st.c >= 0) read(true); else show('home', true);
});
$('bday').addEventListener('submit', e => e.preventDefault());
$('bday').addEventListener('change', () => {
  const y = +$('by').value;
  if (y !== yr.y) sel = -1;
  yr.m = +$('bm').value; yr.d = +$('bd').value; yr.y = y;
  year();
});
$('months').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  sel = +b.dataset.i;
  const fresh = !yr.deals[yr.y][sel].open;
  yr.deals[yr.y][sel].open = true;
  months(); save();
  if (fresh) { $('months').children[sel].firstChild.classList.add('new'); const q = $('months').children[sel].getBoundingClientRect(); FX.burst(q.left + q.width/2, q.top + q.height/2); }
  $('months').children[sel].focus({preventScroll:true});
  $('mread').scrollIntoView({block:'nearest'});
});
$('flipall').addEventListener('click', () => { yr.deals[yr.y].forEach(c => c.open = true); if (sel < 0) sel = 0; months(); save(); });
$('redeal').addEventListener('click', () => { delete yr.deals[yr.y]; sel = -1; months(); save(); });

// ---------- keep your place if the page updates while it is open ----------
const start = s => {
  if (!s) return;
  st = {v:'home', ask: s.ask === 'year' ? 'year' : 'day', t: TOPICS[s.t] ? s.t : -1, c: CARDS[s.c] ? s.c : -1, r: !!s.r};
  if (s.yr) { yr = s.yr; sel = s.sel; }
  if (s.v === 'read' && st.c >= 0) read(); else if (s.v === 'table') table(); else if (s.v === 'talk') talk(st.ask); else if (s.v === 'year') year();
};
deck();
fan.className = 'dealt';
requestAnimationFrame(() => requestAnimationFrame(() => $('scene').classList.add('live')));
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({...st, yr, sel}));
hot?.ready ? hot.ready(start) : start(hot?.data);
}

{
const $ = id => document.getElementById(id);

// ---------- topics: [key in cards.js, button, impact heading, icon, hint] ----------
const TOPICS = [
  ['day', 'My day', "Today's impact on your day", S(22,22,21,'g o',10,.7), 'Think about your day for a sec, then go with whichever one is staring at you.'],
  ['love', 'Love', "Today's impact on your love life", heart(22,21,.44,'g o'), 'Think about them. Yes, that one. Now pick.'],
  ['work', 'Work and school', "Today's impact on work and school", P('M5 15H39V37H5ZM15 15V7H29V15','g o'), 'Think about the thing you should be doing right now. Pick a card instead.'],
  ['money', 'Money', "Today's impact on your money", C(22,22,17,'g o')+S(22,22,9,'k'), 'Think about your bank account. Breathe. Pick a card.'],
  ['friends', 'Friendships', "Today's impact on your friendships", C(14,15,8,'g o')+C(30,15,8,'g o')+P('M4 38Q14 20 22 34Q30 20 40 38Z','g o'), 'Think about your people, me included obviously. Then pick.']
];
const YEAR_ICON = P('M5 9H39V39H5Z','g o')+P('M5 18H39M14 4V11M30 4V11','sk')+S(22,28,7,'k');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const ROMAN = ['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];

// ---------- card faces ----------
// gold leaf corners over the picture
const CORNERS = [[16,46,1,1],[204,46,-1,1],[16,281,1,-1],[204,281,-1,-1]].map(([x,y,a,b]) => T(`translate(${x} ${y}) scale(${a} ${b})`, P('M0 0H34Q30 10 18 10Q10 10 10 18Q10 30 0 34Z','g')+C(9,9,3,'k'))).join('');
const front = n => {
  const name = CARDS[n].name;
  return `<svg viewBox="0 0 220 340" role="img" aria-label="${name} card">${R(2,2,216,336,'g',14)}${R(7,7,206,326,'w',10)}<svg x="16" y="46" width="188" height="235" viewBox="0 0 200 250">${R(0,0,200,250,ART[n][0])}${ART[n][1]}</svg><path fill="none" stroke="#b98a34" stroke-width="2" d="M13 13H207V327H13ZM16 46H204V281H16Z"/>${CORNERS}<g fill="#6b4513" font-family="Cinzel,Georgia,serif" font-weight="700" text-anchor="middle"><text x="110" y="37" font-size="20">${ROMAN[n]}</text><text x="110" y="310" font-size="${name.length>15?15.5:name.length>12?18:21}">${name}</text></g></svg>`;
};
const backArt = R(2,2,216,336,'g',14)+R(7,7,206,326,'w',10)+'<path fill="none" stroke="#b98a34" stroke-width="2" d="M14 14H206V326H14Z"/>'
  +S(110,170,94,'g',24,.7)+C(110,170,60,'w')+'<circle cx="110" cy="170" r="55" fill="none" stroke="#b98a34" stroke-width="2"/>'
  +P('M62 170Q110 124 158 170Q110 216 62 170Z','g')+P('M72 170Q110 136 148 170Q110 204 72 170Z','w')+C(110,170,17,'g')+C(110,170,7,'k')+C(115,165,3,'w')
  +[[110,50],[110,290]].map(([x,y])=>S(x,y,20,'g',4,.3)).join('')
  +[[14,14,1,1],[206,14,-1,1],[14,326,1,-1],[206,326,-1,-1]].map(([x,y,a,b])=>T(`translate(${x} ${y}) scale(${a} ${b})`,'<path fill="none" stroke="#b98a34" stroke-width="2.6" stroke-linecap="round" d="M8 70C10 40 34 44 32 60C30 70 18 68 21 59M70 8C40 10 44 34 60 32C70 30 68 18 59 21M10 10C24 14 34 26 38 40"/>'+C(12,12,5,'g'))).join('');
const back = `<svg viewBox="0 0 220 340" aria-hidden="true">${backArt}</svg>`;


// ---------- the magic circle ----------
const ring = `<svg viewBox="-200 -200 400 400" aria-hidden="true"><g fill="none" stroke="#c6912f" stroke-width="2">${[194,184,150,96].map(r=>`<circle r="${r}"/>`).join('')}${[0,30,60].map(a=>`<path transform="rotate(${a})" stroke-width="1.5" d="M0-150L130 75H-130ZM0 150L-130-75H130Z"/>`).join('')}${Array.from({length:72},(_,i)=>`<path transform="rotate(${i*5})" d="M0-184V${i%6?-177:-168}"/>`).join('')}<circle r="189" stroke="#fffaf1" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 11"/></g>${Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30}) translate(0 -150)"><circle r="13" fill="#fffaf1" stroke="#c6912f" stroke-width="2"/>${S(0,0,10,'g',i%2?4:6,i%2?.3:.5)}</g>`).join('')}</svg>`;
$('hero').innerHTML = `<div class="aura"></div><div class="halo">${ring}</div><div class="wings">${PRINCE.wings}</div><div class="prince">${PRINCE.body}</div><div class="lid">${PRINCE.lids}</div>` + [0,1,2].map(() => `<div class="orb">${back}</div>`).join('');
document.querySelector('.stage .ring').innerHTML = ring;
const calm = () => $('calm').textContent = FX.still ? 'Bring the magic back' : 'Pause the magic';
calm();
$('calm').addEventListener('click', () => { FX.toggle(); calm(); });
const topicButton = (key, label, icon) => `<button data-t="${key}"><svg viewBox="-3 -3 50 50" aria-hidden="true">${icon}</svg>${label}</button>`;
$('topics').innerHTML = TOPICS.map((t,i) => topicButton(i, t[1], t[3])).join('') + topicButton('year', 'My year', YEAR_ICON);

// ---------- shared ----------
// st: v = screen, t = topic, c = card number, r = reversed
let st = {v:'home', t:0, c:-1, r:false}, deal = [], timer;
const show = (v, focus) => {
  clearTimeout(timer);
  $('spell')?.remove();
  if (v !== st.v) document.body.className = 'go';
  st.v = v;
  for (const id of ['home','table','read','year']) $(id).hidden = id !== v;
  scrollTo(0,0);
  if (focus) $({home:'h-home', table:'h-table', read:'name', year:'h-year'}[v]).focus({preventScroll:true});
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
const lay = focus => {
  deal = shuffled(st.c).slice(0,7);
  $('hint').textContent = TOPICS[st.t][4];
  $('spread').className = '';
  $('spread').innerHTML = deal.map((_,i) => `<button data-i="${i}" aria-label="Face-down card ${i+1} of 7" style="--i:${i};--r:${(i-3)*2.5}deg;--y:${Math.abs(i-3)*4}px">${back}</button>`).join('');
  show('table', focus);
};
const read = focus => {
  const s = side(st.c, st.r), t = TOPICS[st.t];
  $('card').innerHTML = `<div class="${st.r?'rev':''}">${front(st.c)}</div>`;
  $('name').textContent = title(st.c, st.r);
  $('key').textContent = s.keywords;
  $('book').textContent = s.book;
  $('mean').textContent = s.meaning;
  $('about').textContent = t[2];
  $('msg').textContent = s.impact[t[0]];
  $('todo').textContent = CARDS[st.c].todo;
  show('read', focus);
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
    b.textContent = 'Original meaning: ' + s.book;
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
    $('yname').textContent = `${c.name} is your ${yr.y} card`;
    $('ymsg').textContent = c.year;
    $('ybook').textContent = c.upright.book;
    $('ymean').textContent = c.upright.meaning;
    $('ymath').textContent = `How it's worked out: ${math}${n ? '' : ' (22 is The Fool)'}. Tarot readers add your birth month, birth day and the digits of the year. Some reduce the total a little differently.`;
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
  if (b.dataset.t === 'year') return year(true);
  st.t = +b.dataset.t;
  lay(true);
});
// the spell: the card flies to the middle, light spirals in, it spins open, then a flash of gold
const cast = (c, from) => {
  const done = () => {
    clearTimeout(timer); FX.end();
    $('spell')?.remove();
    st.c = c.n; st.r = c.r; read(true);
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
$('spread').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || $('spread').className) return;
  const box = b.getBoundingClientRect();
  $('spread').className = 'done';
  cast(deal[+b.dataset.i], box);
});
$('shuffle').addEventListener('click', () => lay());
$('again').addEventListener('click', () => lay(true));
for (const id of ['back','topic','yback']) $(id).addEventListener('click', () => show('home', true));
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
  if (!s || !TOPICS[s.t]) return;
  st = {v:'home', t:s.t, c: CARDS[s.c] ? s.c : -1, r: !!s.r};
  if (s.yr) { yr = s.yr; sel = s.sel; }
  if (s.v === 'read' && st.c >= 0) read(); else if (s.v === 'table') lay(); else if (s.v === 'year') year();
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({...st, yr, sel}));
hot?.ready ? hot.ready(start) : start(hot?.data);
}

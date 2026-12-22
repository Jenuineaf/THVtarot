// The prince and his wings, drawn in code. An original character.
const PRINCE = (() => {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const curve = c => `M${c[0].toFixed(1)} ${c[1].toFixed(1)}C${c.slice(2).map(v => v.toFixed(1)).join(' ')}`;
  const mirror = s => `<g transform="translate(600 0) scale(-1 1)">${s}</g>`;

  // ---------- hair: many fine strands blended between two edge curves ----------
  const SILVER = ['#ffffff','#f4efea','#e2dad4','#cdc3bd','#b3a7a2','#ece4dc','#d9c7ae','#9d918d'];
  const lock = (a, b, n, w, base = '#b9aea9', loose = 5) => {
    const e = [b[6], b[7], b[4], b[5], b[2], b[3], b[0], b[1]];
    let s = `<path fill="${base}" d="${curve(a)}L${e[0]} ${e[1]}C${e.slice(2).join(' ')}Z"/>`;
    for (let i = 0; i < n; i++) {
      const c = mix(a, b, (i + rnd() * .9) / n).map((v, k) => v + (rnd() - .5) * (k > 5 ? loose : 5));
      s += `<path d="${curve(c)}" stroke="${SILVER[Math.floor(rnd() * SILVER.length)]}" stroke-width="${(w * (.35 + rnd() * .9)).toFixed(1)}" opacity="${(.6 + rnd() * .4).toFixed(2)}"/>`;
    }
    return `<g fill="none" stroke-linecap="round">${s}</g>`;
  };

  // ---------- feathers ----------
  const feather = (x, y, len, w, deg, fill, line) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})"><path fill="${fill}" stroke="${line}" stroke-width="1" d="M0 0C${len*.25} ${-w} ${len*.8} ${-w} ${len} ${-w*.1}C${len*.85} ${w*.75} ${len*.3} ${w*.85} 0 0Z"/><path fill="none" stroke="${line}" stroke-width="1.3" d="M0 0Q${len*.5} ${-w*.22} ${len*.94} ${-w*.08}"/></g>`;
  const wing = () => {
    let s = '';
    for (const [n, len, w, fill, line, jit] of [
      [15, 330, 27, 'url(#fw)', '#cbb58d', 14], [14, 235, 24, 'url(#fc2)', '#c9ad78', 12],
      [15, 160, 19, 'url(#fg)', '#8f6420', 14], [15, 105, 16, 'url(#fg)', '#8f6420', 16], [13, 62, 13, 'url(#fw)', '#cbb58d', 14]])
      for (let i = n - 1; i >= 0; i--) {
        const t = i / (n - 1), u = 1 - t;             // t 0 = wing tip, 1 = shoulder
        const x = u*u*-150 + 2*u*t*-120 + 0, y = u*u*-200 + 2*u*t*-40;
        s += feather(x, y, len * (1 - t * .38) * (.93 + rnd() * .12), w, -98 - t * 145 + (rnd() - .5) * jit, fill, line);
      }
    return s;
  };

  // ---------- gold embroidery ----------
  const curl = (x, y, s, r, f = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${s * f})"><path fill="none" stroke="url(#au)" stroke-width="3.4" stroke-linecap="round" d="M0 0C14-34 62-34 60-2C58 22 26 22 28 2C30-10 46-8 44 2M10-14C4-34 18-46 34-48"/><path fill="url(#au)" d="M34-48C44-62 58-60 66-54C58-42 46-40 34-48ZM6-6C-10-14-14-28-10-38C4-34 10-22 6-6Z"/><circle cx="60" cy="24" r="3.4" fill="#fffaf0" stroke="#b98a34"/></g>`;
  const beads = (d, w, gap, c = '#fff8ea') => `<path fill="none" stroke="#a8792a" stroke-width="${w + 1.6}" stroke-linecap="round" stroke-dasharray=".1 ${gap}" d="${d}"/><path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray=".1 ${gap}" d="${d}"/>`;
  const gem = (x, y, r) => `<path fill="url(#au)" stroke="#8f6420" d="M${x} ${y-r*1.9}L${x+r*.6} ${y-r*.6}L${x+r*1.5} ${y}L${x+r*.6} ${y+r*.6}L${x} ${y+r*2.3}L${x-r*.6} ${y+r*.6}L${x-r*1.5} ${y}L${x-r*.6} ${y-r*.6}Z"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#fff" stroke="#d8a94a"/>`;

  const coat = `<path fill="url(#coat)" d="M250 452C190 486 96 502 54 566C26 630 14 710 8 800H238C222 700 216 580 250 452Z"/>
    <path fill="#b98f4e" opacity=".22" d="M150 620C130 690 128 750 130 800H60C64 730 90 660 150 620ZM240 480C214 580 214 700 226 800H200C190 690 200 570 240 480Z"/>
    ${[[84,640,1,-20],[64,730,1.05,10],[128,690,1,-50],[150,592,1,-70],[172,650,.8,20,-1],[118,770,1,-10],[182,740,.85,-60],[196,560,.7,-60]].map(a => curl(...a)).join('')}
    <path fill="none" stroke="url(#au)" stroke-width="13" d="M250 456C218 580 224 700 238 800"/>${beads('M250 456C218 580 224 700 238 800', 5, 11)}
    ${[0,1,2,3,4,5,6,7].map(i => feather(112 + i * 5, 520 + i * 2, 96 - i * 4, 14, 178 - i * 13, 'url(#fg)', '#8f6420')).join('')}${[0,1,2,3,4,5].map(i => feather(126 + i * 5, 514, 56, 11, 176 - i * 16, 'url(#fw)', '#cbb58d')).join('')}${gem(138, 516, 12)}`;

  const eye = `<ellipse cx="260" cy="279" rx="30" ry="15" fill="#b5705c" opacity=".34" filter="url(#b6)"/>
    <path fill="#fffdf8" d="M236 283C247 268 271 267 286 291C274 299 250 299 236 283Z"/>
    <g clip-path="url(#ec)"><circle cx="263" cy="282" r="11.8" fill="url(#iris)" stroke="#4d2f10" stroke-width="1.6"/><circle cx="263" cy="282" r="4.6" fill="#21130a"/><path fill="#5a3a28" opacity=".35" d="M234 266H288V277Q262 268 234 284Z"/></g>
    <path fill="#35231c" d="M229 278C243 262 272 260 288 293C271 267 250 266 238 283C234 283 231 281 229 278Z"/>
    <path fill="none" stroke="#7d5345" stroke-width="1.5" stroke-linecap="round" opacity=".8" d="M239 268C251 256 273 257 284 274M244 294C256 301 270 301 280 296"/>`;
  const brow = `<path fill="#54453f" d="M221 264C240 247 268 249 291 261L289 270C268 261 244 259 221 264Z"/>`;
  const lid = `<path fill="#efc7a9" d="M233 281C247 264 273 263 288 292C274 302 248 302 233 281Z"/><path fill="none" stroke="#35231c" stroke-width="3" stroke-linecap="round" d="M233 284C247 299 273 301 288 293"/>`;

  const ear = `<path fill="url(#sk)" stroke="#c58a68" stroke-width="1.4" d="M214 262C194 250 190 278 198 300C202 318 212 322 218 314Z"/><path fill="none" stroke="#b87455" stroke-width="2" d="M210 274C200 270 200 290 208 304"/>`;
  const face = `${ear}${mirror(ear)}<path fill="url(#sk)" d="M244 360V460C262 486 338 486 356 460V360Z"/><path fill="#a8674a" opacity=".5" filter="url(#b6)" d="M240 366C276 424 324 424 360 366V424C330 448 276 442 240 408Z"/>
    <path fill="url(#sk)" d="M212 250C210 296 213 332 223 359C233 383 268 414 286 418H314C332 414 367 383 377 359C387 332 390 296 388 250C388 160 212 160 212 250Z"/>
    <g clip-path="url(#fcl)"><path fill="#c07f5c" opacity=".5" filter="url(#b14)" d="M392 220V420H306C346 392 356 350 358 310C368 280 370 250 366 220Z"/><path fill="#c07f5c" opacity=".34" filter="url(#b14)" d="M206 300C226 330 238 372 270 410H206ZM206 160H394V232Q300 190 206 238Z"/>
      <path fill="#6f5a52" opacity=".13" filter="url(#b6)" fill-rule="evenodd" d="M208 316C234 352 262 350 300 350S366 352 392 316V424H208ZM272 366Q300 392 328 366Q300 350 272 366Z"/><ellipse cx="240" cy="326" rx="22" ry="12" fill="#e58f7e" opacity=".12" filter="url(#b6)"/><ellipse cx="358" cy="326" rx="20" ry="12" fill="#e07f6e" opacity=".1" filter="url(#b6)"/></g>
    <g transform="translate(0 72) scale(1 .745)">${eye}${mirror(eye)}</g>
    ${brow}${mirror(brow)}
    <circle cx="267" cy="279" r="2.8" fill="#fff"/><circle cx="341" cy="279" r="2.8" fill="#fff"/><circle cx="259" cy="288" r="1.6" fill="#fff"/><circle cx="333" cy="288" r="1.6" fill="#fff"/>
    <path fill="#b87455" opacity=".5" filter="url(#b3)" d="M291 262C290 290 284 318 284 334C290 340 296 336 294 326C292 306 296 286 291 262Z"/><path fill="#fff" opacity=".75" filter="url(#b3)" d="M299 262L297 326Q301 333 305 326L302 262Z"/>
    <path fill="none" stroke="#9c5a42" stroke-width="2.2" stroke-linecap="round" d="M287 337Q292 343 297 340M303 340Q308 343 313 337"/>
    <path fill="#bb8472" d="M274 366C284 360 293 355 300 359C307 355 316 360 326 365C314 371 306 369 300 371C294 369 286 371 274 366Z"/>
    <path fill="url(#lip)" d="M278 368C290 372 310 372 322 367C316 379 308 382 300 382C292 382 284 379 278 368Z"/><path fill="none" stroke="#7a4537" stroke-width="1.8" stroke-linecap="round" d="M273 366C286 372 294 368 300 371C306 368 316 371 328 363"/><path fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55" d="M294 377Q301 380 309 376"/>
    <path fill="#b87455" opacity=".4" filter="url(#b3)" d="M288 391Q300 397 312 391Q300 402 288 391Z"/>`;

  const earring = (x, y) => `${beads(`M${x} ${y}V${y+44}`, 4, 8)}${gem(x, y + 58, 8)}<circle cx="${x}" cy="${y}" r="5" fill="url(#au)" stroke="#8f6420"/>`;
  const tiara = `<path fill="none" stroke="url(#au)" stroke-width="7" d="M208 196C238 158 270 152 300 178C330 152 362 158 392 196"/>
    ${[-3,-2,-1,1,2,3].map(i => feather(300 + i * 26, 170 + Math.abs(i) * 1 - (Math.abs(i) === 2 ? 8 : 0), 62 - Math.abs(i) * 9, 10, -90 + i * 13, 'url(#au)', '#8f6420')).join('')}
    <path fill="url(#au)" stroke="#8f6420" stroke-width="1.4" d="M300 182C286 160 288 136 300 96C312 136 314 160 300 182Z"/>${gem(300, 158, 9)}
    ${beads('M210 197C238 162 270 156 300 182C330 156 362 162 390 197', 5, 13)}`;

  const FEATHERS = `<linearGradient id="fw"><stop offset="0" stop-color="#e9d6b0"/><stop offset=".4" stop-color="#fffdf7"/><stop offset="1" stop-color="#f3e9d8"/></linearGradient>
    <linearGradient id="fc2"><stop offset="0" stop-color="#c99b45"/><stop offset=".5" stop-color="#fbf0d8"/><stop offset="1" stop-color="#fffdf7"/></linearGradient>
    <linearGradient id="fg"><stop offset="0" stop-color="#8f6420"/><stop offset=".5" stop-color="#e3b34e"/><stop offset="1" stop-color="#fdeab0"/></linearGradient>
    <linearGradient id="au" x2="1" y2="1"><stop offset="0" stop-color="#fbe7ae"/><stop offset=".5" stop-color="#d4a243"/><stop offset="1" stop-color="#a06f22"/></linearGradient>`;

  const defs = `<defs>${FEATHERS}
    <linearGradient id="sk" x1="0" x2="1" y2=".4"><stop offset="0" stop-color="#fff0e2"/><stop offset=".6" stop-color="#f7d9c1"/><stop offset="1" stop-color="#e3b092"/></linearGradient>
    <linearGradient id="coat" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".5" stop-color="#f0dfc0"/><stop offset="1" stop-color="#d2ad6c"/></linearGradient>
    <linearGradient id="silk" x2="1" y2=".3"><stop offset="0" stop-color="#e8dccb"/><stop offset=".35" stop-color="#fffdf8"/><stop offset=".6" stop-color="#eee2d1"/><stop offset=".8" stop-color="#fffdf8"/><stop offset="1" stop-color="#dccbb2"/></linearGradient>
    <radialGradient id="iris" cy=".7"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#d79a33"/><stop offset="1" stop-color="#6b4212"/></radialGradient>
    <linearGradient id="lip" x2="0" y2="1"><stop offset="0" stop-color="#c79480"/><stop offset="1" stop-color="#d9ab95"/></linearGradient>
    ${[['b3',3],['b6',6],['b14',13]].map(([i,b]) => `<filter id="${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${b}"/></filter>`).join('')}
    <clipPath id="ec"><path d="M236 283C247 268 271 267 286 291C274 299 250 299 236 283Z"/></clipPath>
    <clipPath id="fcl"><path d="M212 250C210 296 213 332 223 359C233 383 268 414 286 418H314C332 414 367 383 377 359C387 332 390 296 388 250C388 160 212 160 212 250Z"/></clipPath></defs>`;

  const both = (a, b, n, w) => lock(a, b, n, w) + mirror(lock(a, b, n, w, '#a49893'));
  const hairBack = both([290,96,176,92,170,200,196,302],[300,130,250,200,230,250,236,312],44,5);
  const hairFront =
    both([210,196,194,236,200,270,214,318],[236,192,226,240,224,280,214,318],12,3)
    + both([240,122,164,142,146,196,152,240],[266,138,208,180,186,214,152,240],20,4)
    + both([252,120,178,146,170,220,184,288],[278,136,216,190,208,244,184,288],28,4)
    + lock([240,190,196,136,206,88,262,64],[276,180,248,132,246,98,262,64],22,4)
    + lock([340,180,356,120,392,96,440,136],[366,192,376,150,404,130,440,136],20,4,'#a99d98')
    + lock([262,182,232,104,270,54,338,58],[304,174,288,120,308,82,338,58],28,4.4)
    + lock([290,178,280,96,336,52,404,86],[330,176,336,118,362,86,404,86],28,4.4,'#a99d98')
    + lock([288,118,246,148,222,190,224,248],[314,130,294,184,256,216,224,248],22,3.6)
    + lock([302,118,290,168,276,206,254,242],[326,128,316,184,290,222,254,242],18,3.4)
    + lock([310,118,358,142,388,184,382,250],[302,140,334,178,360,210,382,250],20,3.4,'#a99d98')
    + lock([312,122,330,168,344,200,350,236],[326,120,346,158,358,196,350,236],10,3);
  const wisps = `<g fill="none" stroke-linecap="round"><path stroke="#fff" stroke-width="2.2" d="M250 128C222 96 236 66 272 54M322 100C346 60 388 58 416 84M184 288C178 300 172 306 164 308M416 288C422 300 428 306 436 308"/><path stroke="#d9cfc8" stroke-width="2" d="M296 120C290 70 316 42 352 44M236 150C190 150 160 184 146 214"/></g>`;

  const body = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 800" width="1350" height="1200">${defs}<g transform="translate(150 6)">
    <g transform="translate(30 44) scale(.9)">${hairBack}</g>
    <path fill="url(#sk)" d="M250 400C250 450 240 474 190 496L300 690L410 496C360 474 350 450 350 400Z"/>
    <path fill="#a8674a" opacity=".32" filter="url(#b6)" d="M258 418C280 452 324 452 352 414V470C326 500 300 500 290 470ZM330 500L388 506L320 620Z"/>
    <path fill="none" stroke="#b87455" stroke-width="3" stroke-linecap="round" opacity=".6" d="M226 498Q262 500 288 514M374 498Q338 500 312 514M299 448Q306 456 301 466"/>
    <path fill="url(#silk)" d="M206 484L300 668L394 484L412 520V800H188V520Z"/><path fill="none" stroke="#cdb894" stroke-width="2" opacity=".7" d="M250 600C250 680 270 720 262 800M350 600C350 680 330 720 338 800"/>
    <path fill="url(#silk)" stroke="#d9c29a" d="M246 446C226 466 208 480 196 492L252 600L290 640C262 580 244 510 246 446ZM354 446C374 466 392 480 404 492L348 600L310 640C338 580 356 510 354 446Z"/><path fill="none" stroke="url(#au)" stroke-width="4" d="M246 446C244 510 262 580 298 654M354 446C356 510 338 580 302 654"/>
    <g transform="translate(30 44) scale(.9)">${face}</g>
    ${coat}${mirror(coat)}
    <path fill="none" stroke="url(#au)" stroke-width="7" stroke-dasharray="11 3" d="M246 484C258 552 342 552 354 484"/>
    ${beads('M240 494C246 612 354 612 360 494', 7, 9.5)}<path fill="none" stroke="url(#au)" stroke-width="4" stroke-dasharray="7 2" d="M236 500C240 690 360 690 364 500"/>
    ${gem(300, 546, 13)}${gem(300, 664, 20)}${beads('M290 690V726M300 700V744M310 690V726', 4, 8)}
    <g transform="translate(30 44) scale(.9)">${hairFront}${wisps}${tiara}
    ${earring(396, 322)}
    <path fill="none" stroke="url(#au)" stroke-width="2" d="M300 182V206"/>${gem(300, 219, 6.5)}</g>
  </g></svg>`;

  const wings = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 800" width="1350" height="1200"><defs>
${FEATHERS}</defs>
    <g transform="translate(330 540)">${wing()}</g><g transform="translate(570 540) scale(-1 1)">${wing()}</g></svg>`;
  const img = (svg, alt) => `<img alt="${alt}" src="${URL.createObjectURL(new Blob([svg], {type:'image/svg+xml'}))}">`;
  return {
    body: img(body, 'Your bestie, a prince with swept silver hair, golden eyes, a feathered gold crown and an embroidered ivory coat'),
    wings: img(wings, ''),
    // only the eyelids move, so he can blink without redrawing the rest of him
    lids: `<svg viewBox="0 0 900 800" aria-hidden="true"><g transform="translate(150 6)"><g transform="translate(30 44) scale(.9)"><g transform="translate(0 72) scale(1 .745)">${lid}${mirror(lid)}</g></g></g></svg>`
  };
})();

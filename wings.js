// The wings behind the prince, drawn feather by feather. (The prince himself is prince.webp.)
const WINGS = (() => {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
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

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -50 1300 900" width="1950" height="1350"><defs><linearGradient id="fw"><stop offset="0" stop-color="#e9d6b0"/><stop offset=".4" stop-color="#fffdf7"/><stop offset="1" stop-color="#f3e9d8"/></linearGradient>
    <linearGradient id="fc2"><stop offset="0" stop-color="#c99b45"/><stop offset=".5" stop-color="#fbf0d8"/><stop offset="1" stop-color="#fffdf7"/></linearGradient>
    <linearGradient id="fg"><stop offset="0" stop-color="#8f6420"/><stop offset=".5" stop-color="#e3b34e"/><stop offset="1" stop-color="#fdeab0"/></linearGradient>
    <linearGradient id="au" x2="1" y2="1"><stop offset="0" stop-color="#fbe7ae"/><stop offset=".5" stop-color="#d4a243"/><stop offset="1" stop-color="#a06f22"/></linearGradient></defs><g transform="translate(330 540)">${wing()}</g><g transform="translate(570 540) scale(-1 1)">${wing()}</g></svg>`;
  return `<img alt="" src="${URL.createObjectURL(new Blob([svg], {type:'image/svg+xml'}))}">`;
})();

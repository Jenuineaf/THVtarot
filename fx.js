// All the magic: liquid gold behind the page, and glitter, feathers and ribbons of light in front of it.
const FX = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let still = calm;
  try { still = calm || localStorage.getItem('tarot-still') === '1'; } catch {}

  // ---------- liquid gold and pearl (WebGL). Without WebGL the CSS background shows instead ----------
  const bg = document.getElementById('gold'), gl = bg.getContext('webgl', {antialias:false, alpha:false});
  let paint = () => {};
  if (gl) {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t,m;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float b(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
      void main(){vec2 p=gl_FragCoord.xy/min(r.x,r.y)*1.25;
        vec2 q=vec2(b(p+t*.05),b(p+vec2(5.2,1.3)-t*.04));
        vec2 w=vec2(b(p+3.2*q+vec2(1.7,9.2)+t*.07),b(p+3.2*q+vec2(8.3,2.8)-t*.05));
        float f=b(p+3.*w);
        float fold=.5+.5*sin(f*22.+w.x*7.);
        vec3 c=mix(vec3(.90,.83,.73),vec3(1.,.985,.955),smoothstep(.1,.8,fold));
        float vein=pow(1.-abs(sin(f*11.+q.y*5.)),7.);
        float pool=smoothstep(.56,.74,w.y+.18*q.x);
        vec3 au=mix(vec3(.66,.44,.13),vec3(1.,.86,.52),fold);
        c=mix(c,au,clamp(vein*.75+pool*.72,0.,.92));
        c+=vec3(1.,.9,.65)*pow(fold,18.)*.22*(pool+vein);
        c+=vec3(1.,.86,.5)*m*.22*vein;
        gl_FragColor=vec4(c,1.);}`));
    gl.linkProgram(pr);
    if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      const U = k => gl.getUniformLocation(pr, k), ur = U('r'), ut = U('t'), um = U('m');
      paint = t => { gl.viewport(0, 0, bg.width, bg.height); gl.uniform2f(ur, bg.width, bg.height); gl.uniform1f(ut, t); gl.uniform1f(um, surge); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    } else bg.hidden = true;
  } else bg.hidden = true;

  // ---------- glitter ----------
  // #air floats behind the text, #magic is on top for clicks and spells
  const layers = ['air','magic'].map(id => document.getElementById(id)), [air, top] = layers.map(l => l.getContext('2d'));
  let c = air, dirty = false;
  let W, H, D, surge = 0, gap = false;
  const TAU = Math.PI * 2, R = (a, b) => a + Math.random() * (b - a);
  const sprite = (core, glow) => {
    const s = document.createElement('canvas'); s.width = s.height = 64;
    const x = s.getContext('2d'), g = x.createRadialGradient(32,32,0,32,32,30);
    g.addColorStop(0, glow + 'cc'); g.addColorStop(.3, glow + '44'); g.addColorStop(1, glow + '00');
    x.fillStyle = g; x.fillRect(0,0,64,64);
    x.fillStyle = core; x.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 3.6 : 27; x.lineTo(32 + r * Math.cos(a), 32 + r * Math.sin(a)); }
    x.fill(); return s;
  };
  const SP = [sprite('#fffdf4','#ffe7a3'), sprite('#e0a93a','#ffd97a'), sprite('#b9801f','#f3c35a')];
  let dust = [], sparks = [], plumes = [];
  const mote = () => ({x:R(0,W), y:R(0,H), s:R(5,20), k:Math.floor(R(0,3)), p:R(0,TAU), v:R(6,22), w:R(1.2,3)});
  const plume = first => ({x:R(0,W), y:first ? R(0,H) : -60, s:R(24,52), a:R(0,TAU), p:R(0,TAU), v:R(18,38), g:Math.random() < .45});
  const size = () => {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5);
    for (const l of layers) { l.width = W * D; l.height = H * D; }
    const q = Math.min(1, 440 / Math.max(W, H)); bg.width = W * q; bg.height = H * q;
    dust = Array.from({length: W < 700 ? 45 : 95}, mote); plumes = Array.from({length: W < 700 ? 4 : 8}, () => plume(true));
    if (still) once();
  };
  const spark = (x, y, n, pow, s = 16) => { for (let i = 0; i < n && sparks.length < 520; i++) { const a = R(0,TAU), v = R(.15,1) * pow; sparks.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v - pow*.12, s:R(4,s), k:Math.floor(R(0,3)), l:R(.5,1.5), t:0}); } };

  // ribbons of light: two drift around the page, more spiral in during a spell
  const ribbons = [0,1].map(i => ({pts:[], i}));
  let spell = null, embers = [];
  const palm = [[],[],[]], prince = document.getElementById('prince');
  const ribbon = (pts, w, a) => {
    for (const [col, k] of [['255,205,95', 3.4], ['255,246,214', 1]]) for (let i = 1; i < pts.length; i++) {
      const f = i / pts.length;
      c.strokeStyle = `rgba(${col},${a * f * (k > 1 ? .28 : .95)})`; c.lineWidth = w * f * k; c.beginPath(); c.moveTo(...pts[i-1]); c.lineTo(...pts[i]); c.stroke();
    }
  };
  const star = (x, y, s, k, a, rot) => { c.globalAlpha = a; c.setTransform(D*Math.cos(rot), D*Math.sin(rot), -D*Math.sin(rot), D*Math.cos(rot), x*D, y*D); c.drawImage(SP[k], -s, -s, s*2, s*2); c.setTransform(D,0,0,D,0,0); c.globalAlpha = 1; };

  const draw = (T, dt) => {
    c = air; c.setTransform(D,0,0,D,0,0); c.clearRect(0,0,W,H); c.lineCap = 'round';
    for (const f of plumes) {
      f.y += f.v * dt; f.x += Math.sin(T * .8 + f.p) * 22 * dt; f.a += Math.cos(T * .7 + f.p) * .5 * dt;
      if (f.y > H + 70) Object.assign(f, plume());
      c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.globalAlpha = .85;
      c.fillStyle = f.g ? '#e2b557' : '#fffdf8'; c.strokeStyle = f.g ? '#9a6c22' : '#cdb284'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(f.s*.25,-f.s*.24,f.s*.8,-f.s*.24,f.s,0); c.bezierCurveTo(f.s*.8,f.s*.17,f.s*.3,f.s*.2,0,0); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-f.s*.15,0); c.lineTo(f.s*.9,0); c.stroke(); c.restore();
    }
    for (const r of ribbons) {
      if (gap) r.pts = [];
      const u = T * .32 + r.i * 3.4;
      r.pts.push([W*(.5+.56*Math.sin(u*1.3+r.i)), H*(.5+.46*Math.sin(u*1.9+1+r.i*2))]);
      if (r.pts.length > 90) r.pts.shift();
      ribbon(r.pts, 2.4, .7);
    }
    // light pouring from the prince's hand and card
    if (prince.offsetParent) {
      const b = prince.getBoundingClientRect(), hx = b.left + b.width*.17, hy = b.top + b.height*.37;
      for (const [i, r] of palm.entries()) {
        if (gap) r.length = 0;
        const a = T * (2.1 + i*.5) + i*2.1, q = b.width * (.13 + .07*Math.sin(T*.8 + i*2));
        r.push([Math.cos(a)*q, Math.sin(a)*q*(i ? .5 : 1.1) - b.width*.02]); if (r.length > 50) r.shift();
        c.save(); c.translate(hx, hy); ribbon(r, 2.8, .95); c.restore();
      }
      if (embers.length < 60 && Math.random() < .6) {
        const tarot = Math.random() < .35;
        embers.push({x: tarot ? b.left + b.width*R(.83,.94) : hx + R(-.08,.08)*b.width, y: tarot ? b.top + b.height*R(.35,.46) : hy + R(-.04,.04)*b.height, vx:R(-16,16), v:R(18,52), s:R(5,13), k:Math.floor(R(0,3)), l:R(1.2,2.8), t:0});
      }
    }
    embers = embers.filter(e => (e.t += dt) < e.l);
    for (const e of embers) { e.y -= e.v*dt; e.x += e.vx*dt; star(e.x, e.y, e.s, e.k, Math.sin(Math.PI*e.t/e.l), e.t); }
    for (const d of dust) {
      d.y -= d.v * dt; d.x += Math.sin(T + d.p) * 8 * dt; if (d.y < -20) { d.y = H + 20; d.x = R(0,W); }
      const tw = Math.max(0, Math.sin(T * d.w + d.p)); if (tw > .02) star(d.x, d.y, d.s * (.35 + tw * .65), d.k, tw, d.p * .2);
    }
    c = top;
    if (dirty) { c.setTransform(D,0,0,D,0,0); c.clearRect(0,0,W,H); c.lineCap = 'round'; }
    dirty = !!(spell || sparks.length);
    if (spell) {
      const end = (T - spell.t0) / spell.d, big = Math.min(W,H);
      if (end > 1) spell = null; else {
        spell.arms.forEach((pts, i) => {
          for (let e = spell.e; e < end; e += .004) {
            const a = e*e*15 + e*5 + i*TAU/spell.arms.length, rad = big * (.62 * (1 - e) + .2 + .05*Math.sin(e*15+i));
            pts.push([spell.x + Math.cos(a)*rad*.9, spell.y + Math.sin(a)*rad*(i%2 ? .5 : 1.05)]);
          }
          if (pts.length > 80) pts.splice(0, pts.length - 80);
          ribbon(pts, 4.6, 1);
          if (pts.length) spark(...pts[pts.length-1], 1, 50, 13);
        });
        spell.e = end;
      }
    }
    sparks = sparks.filter(s => (s.t += dt) < s.l);
    for (const s of sparks) { s.x += s.vx*dt; s.y += s.vy*dt; s.vx *= .975; s.vy = s.vy*.975 + 26*dt; const f = 1 - s.t/s.l; star(s.x, s.y, s.s*(.4+f*.6), s.k, f, s.t*2); }
    surge *= .97;
  };
  let raf, last = 0, tick = 0;
  const loop = ms => { raf = requestAnimationFrame(loop); const T = ms/1000, dt = Math.min(.05, T - last); gap = T - last > .25; last = T; draw(T, dt); if (tick++ % 3 === 0) paint(T); };
  const once = () => { top.clearRect(0,0,W,H); c = air; paint(12); c.setTransform(D,0,0,D,0,0); c.clearRect(0,0,W,H); for (const d of dust) star(d.x, d.y, d.s*.7, d.k, .8, 0); };
  const run = () => { cancelAnimationFrame(raf); document.documentElement.classList.toggle('still', still); if (still) { sparks = []; spell = null; once(); } else raf = requestAnimationFrame(loop); };
  addEventListener('resize', size); size(); run();

  let lx = 0, ly = 0;
  addEventListener('pointermove', e => { if (still || Math.hypot(e.clientX-lx, e.clientY-ly) < 16) return; lx = e.clientX; ly = e.clientY; spark(lx, ly, 2, 34, 11); }, {passive:true});
  addEventListener('pointerdown', e => { if (!still) spark(e.clientX, e.clientY, 22, 190); }, {passive:true});
  return {
    get still() { return still; },
    toggle() { still = !still; try { localStorage.setItem('tarot-still', still ? '1' : '0'); } catch {} run(); },
    cast(x, y, d) { if (!still) { spell = {x, y, d, t0:last, e:0, arms:[[],[],[],[],[]]}; surge = 1; } },
    burst(x, y) { if (!still) { spark(x, y, 240, 760, 24); surge = 2; } },
    end() { spell = null; }
  };
})();

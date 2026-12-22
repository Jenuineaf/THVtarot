// All the magic: a still pearl and gold background, glitter and sparkles, and the card spell.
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
      paint = t => { gl.viewport(0, 0, bg.width, bg.height); gl.uniform2f(ur, bg.width, bg.height); gl.uniform1f(ut, t); gl.uniform1f(um, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    } else bg.hidden = true;
  } else bg.hidden = true;

  // ---------- glitter ----------
  // #air floats behind the text, #magic is on top for clicks and spells
  const layers = ['air','magic'].map(id => document.getElementById(id)), [air, top] = layers.map(l => l.getContext('2d'));
  let c = air, dirty = false;
  let W, H, D;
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
  let dust = [], sparks = [];
  const mote = () => ({x:R(0,W), y:R(0,H), s:R(5,20), k:Math.floor(R(0,3)), p:R(0,TAU), v:R(6,22), w:R(1.2,3)});
  const size = () => {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5);
    for (const l of layers) { l.width = W * D; l.height = H * D; }
    const q = Math.min(1, 440 / Math.max(W, H)); bg.width = W * q; bg.height = H * q;
    dust = Array.from({length: W < 700 ? 45 : 95}, mote);
    if (still) once(); else paint(12);
  };
  const spark = (x, y, n, pow, s = 16) => { for (let i = 0; i < n && sparks.length < 520; i++) { const a = R(0,TAU), v = R(.15,1) * pow; sparks.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v - pow*.12, s:R(4,s), k:Math.floor(R(0,3)), l:R(.5,1.5), t:0}); } };

  // ribbons of light, only during a spell
  let spell = null, embers = [];
  const prince = document.getElementById('prince');
  const ribbon = (pts, w, a) => {
    for (const [col, k] of [['255,205,95', 3.4], ['255,246,214', 1]]) for (let i = 1; i < pts.length; i++) {
      const f = i / pts.length;
      c.strokeStyle = `rgba(${col},${a * f * (k > 1 ? .28 : .95)})`; c.lineWidth = w * f * k; c.beginPath(); c.moveTo(...pts[i-1]); c.lineTo(...pts[i]); c.stroke();
    }
  };
  const star = (x, y, s, k, a, rot) => { c.globalAlpha = a; c.setTransform(D*Math.cos(rot), D*Math.sin(rot), -D*Math.sin(rot), D*Math.cos(rot), x*D, y*D); c.drawImage(SP[k], -s, -s, s*2, s*2); c.setTransform(D,0,0,D,0,0); c.globalAlpha = 1; };

  const draw = (T, dt) => {
    c = air; c.setTransform(D,0,0,D,0,0); c.clearRect(0,0,W,H); c.lineCap = 'round';
    // light pouring from the prince's hand and card
    if (prince.offsetParent) {
      const b = prince.getBoundingClientRect(), hx = b.left + b.width*.17, hy = b.top + b.height*.37;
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
  };
  let raf, last = 0;
  const loop = ms => { raf = requestAnimationFrame(loop); const T = ms/1000, dt = Math.min(.05, T - last); last = T; draw(T, dt); };
  const once = () => { top.clearRect(0,0,W,H); c = air; paint(12); c.setTransform(D,0,0,D,0,0); c.clearRect(0,0,W,H); for (const d of dust) star(d.x, d.y, d.s*.7, d.k, .8, 0); };
  const run = () => { cancelAnimationFrame(raf); document.documentElement.classList.toggle('still', still); if (still) { sparks = []; spell = null; once(); } else raf = requestAnimationFrame(loop); };
  addEventListener('resize', size); size(); run();

  let lx = 0, ly = 0;
  addEventListener('pointermove', e => { if (still || Math.hypot(e.clientX-lx, e.clientY-ly) < 16) return; lx = e.clientX; ly = e.clientY; spark(lx, ly, 2, 34, 11); }, {passive:true});
  addEventListener('pointerdown', e => { if (!still) spark(e.clientX, e.clientY, 22, 190); }, {passive:true});
  return {
    get still() { return still; },
    toggle() { still = !still; try { localStorage.setItem('tarot-still', still ? '1' : '0'); } catch {} run(); },
    cast(x, y, d) { if (!still) { spell = {x, y, d, t0:last, e:0, arms:[[],[],[],[],[]]}; } },
    burst(x, y) { if (!still) { spark(x, y, 240, 760, 24); } },
    end() { spell = null; }
  };
})();

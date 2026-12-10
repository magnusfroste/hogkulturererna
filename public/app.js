/* app.js – Högkulturerna. Framväxten av högkulturer och antikens arv, åk 7–9
   (Lgr22 HI.7-9.1.1). Allt ritas i kod, ingen bildfil och ingen talsyntes –
   bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.HK;
const ANTAL = D.nivaer.reduce(function (a, n) { return a + n.uppgifter.length; }, 0);
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

const SAND = '#EAD9A8', STEN = '#C9B896', STEN2 = '#B39F78', BLA = '#3A5570',
      NIL = '#4A7BA6', GRON = '#6FA35A', TERRA = '#B4623A', INK = '#2C2A26',
      GULD = '#E8B94A', VIT = '#FBF7EF', HIMMEL = '#EAF2F7', FEL = '#C9453D';

function grund(w, h, jord) {
  /* ljus himmel uppe, jord nere */
  ctx.fillStyle = HIMMEL;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = jord;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);
}

function sol(x, y, r) {
  ctx.fillStyle = GULD;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(232,185,74,.8)'; ctx.lineWidth = 3;
  for (let k = 0; k < 8; k += 1) {
    const a = k * Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4));
    ctx.lineTo(x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12));
    ctx.stroke();
  }
}

function palm(x, bas, st) {
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = Math.max(3, st * 0.09); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, bas); ctx.quadraticCurveTo(x + st * 0.10, bas - st * 0.6, x + st * 0.06, bas - st);
  ctx.stroke();
  ctx.fillStyle = GRON;
  for (let k = 0; k < 5; k += 1) {
    const a = -Math.PI / 2 + (k - 2) * 0.55;
    ctx.beginPath();
    ctx.ellipse(x + st * 0.06 + Math.cos(a) * st * 0.20, bas - st + Math.sin(a) * st * 0.16,
      st * 0.20, st * 0.055, a, 0, Math.PI * 2);
    ctx.fill();
  }
}

function tri(x, y1, y2, halfw, farg) {
  ctx.fillStyle = farg;
  ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x - halfw, y2); ctx.lineTo(x + halfw, y2);
  ctx.closePath(); ctx.fill();
}

function figur(x, y, s, farg) {
  /* litet pin-man: huvud, kropp, ben */
  ctx.strokeStyle = farg; ctx.lineWidth = Math.max(2, s * 0.16); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - s * 0.72, s * 0.20, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.5); ctx.lineTo(x, y - s * 0.1);
  ctx.moveTo(x, y - s * 0.1); ctx.lineTo(x - s * 0.16, y);
  ctx.moveTo(x, y - s * 0.1); ctx.lineTo(x + s * 0.16, y);
  ctx.moveTo(x, y - s * 0.42); ctx.lineTo(x - s * 0.22, y - s * 0.22);
  ctx.moveTo(x, y - s * 0.42); ctx.lineTo(x + s * 0.22, y - s * 0.22);
  ctx.stroke();
}

/* ---------- 15 scener ---------- */
function ritaPyramid(w, h) {
  grund(w, h, SAND);
  sol(w * 0.14, h * 0.16, Math.min(w * 0.04, 22));
  tri(w * 0.52, h * 0.30, h * 0.70, Math.min(w * 0.26, 250), '#CBB078');
  ctx.fillStyle = '#B39F62';
  ctx.beginPath(); ctx.moveTo(w * 0.52, h * 0.30); ctx.lineTo(w * 0.52, h * 0.70);
  ctx.lineTo(w * 0.52 + Math.min(w * 0.26, 250), h * 0.70); ctx.closePath(); ctx.fill();
  tri(w * 0.20, h * 0.48, h * 0.70, Math.min(w * 0.13, 130), STEN2);
  tri(w * 0.80, h * 0.52, h * 0.70, Math.min(w * 0.11, 110), STEN2);
  ctx.strokeStyle = 'rgba(44,42,38,.35)'; ctx.lineWidth = 2;
  for (let k = 1; k <= 4; k += 1) {
    const y = h * 0.70 - (h * 0.40) * (k / 5) * 0.9;
    ctx.beginPath(); ctx.moveTo(w * 0.52 - Math.min(w * 0.26, 250) * (1 - k / 5), y);
    ctx.lineTo(w * 0.52 + Math.min(w * 0.26, 250) * (1 - k / 5), y); ctx.stroke();
  }
}

function ritaZiggurat(w, h) {
  grund(w, h, SAND);
  const cx = w * 0.5, bw = Math.min(w * 0.44, 340);
  for (let k = 0; k < 4; k += 1) {
    ctx.fillStyle = k % 2 ? '#C0AA84' : STEN;
    const bh = h * 0.085, y = h * 0.66 - k * bh, b = bw * (1 - k * 0.20);
    ctx.fillRect(cx - b / 2, y - bh, b, bh);
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx + bw * 0.30, h * 0.66);
  ctx.lineTo(cx - bw * 0.06, h * 0.66 - 4 * h * 0.085); ctx.stroke();
  palm(w * 0.16, h * 0.68, h * 0.22);
  palm(w * 0.86, h * 0.68, h * 0.18);
}

function ritaIndus(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  /* stadsplan: mur, raka gator, kvartersklossar, avlopp */
  const x0 = w * 0.08, y0 = h * 0.12, x1 = w * 0.72, y1 = h * 0.88;
  ctx.fillStyle = '#E4D7B4';
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = STEN2; ctx.lineWidth = Math.max(6, h * 0.05);
  ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  const gx = (x0 + x1) / 2, gy = (y0 + y1) / 2;
  const gatB = Math.max(10, h * 0.07);
  ctx.fillStyle = VIT;
  ctx.fillRect(gx - gatB / 2, y0, gatB, y1 - y0);
  ctx.fillRect(x0, gy - gatB / 2, x1 - x0, gatB);
  const kolW = Math.min((gx - x0 - gatB) / 2, (x1 - gx - gatB) / 2);
  const kolH = Math.min((gy - y0 - gatB) / 2, (y1 - gy - gatB) / 2);
  ctx.fillStyle = STEN;
  const block = [[x0, y0], [gx + gatB / 2, y0], [x0, gy + gatB / 2], [gx + gatB / 2, gy + gatB / 2]];
  block.forEach(function (b, k) {
    ctx.fillRect(b[0], b[1], kolW, kolH);
    ctx.strokeStyle = 'rgba(44,42,38,.3)'; ctx.lineWidth = 2;
    ctx.strokeRect(b[0] + kolW * 0.12, b[1] + kolH * 0.12, kolW * 0.76, kolH * 0.76);
    ctx.fillStyle = 'rgba(44,42,38,.15)';
    ctx.fillRect(b[0] + kolW * (k % 2 ? 0.2 : 0.45), b[1] + kolH * 0.3, kolW * 0.2, kolH * 0.2);
    ctx.fillStyle = STEN;
  });
  /* avlopp under gatan: streckad led till floden */
  ctx.strokeStyle = NIL; ctx.lineWidth = 3; ctx.setLineDash([9, 7]);
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(x1, gy); ctx.lineTo(x1 + w * 0.06, gy); ctx.stroke();
  ctx.setLineDash([]);
  const ax = x1 + w * 0.06;
  ctx.fillStyle = NIL;
  ctx.beginPath(); ctx.moveTo(ax + 14, gy); ctx.lineTo(ax - 2, gy - 9); ctx.lineTo(ax - 2, gy + 9);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = NIL;
  ctx.fillRect(ax + 14, h * 0.2, w * 0.09, h * 0.62);
}

function ritaArme(w, h) {
  grund(w, h, '#D8CBB4');
  /* gravhög baktill */
  ctx.fillStyle = STEN2;
  ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.52, w * 0.30, h * 0.22, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillRect(w * 0.46, h * 0.50, w * 0.08, h * 0.06);
  /* tre led av lersoldater */
  for (let rad = 0; rad < 3; rad += 1) {
    const y = h * 0.66 + rad * h * 0.11;
    const s = h * (0.20 + rad * 0.05);
    for (let k = 0; k < 6; k += 1) {
      const x = w * 0.16 + k * w * 0.135 + (rad % 2) * w * 0.05;
      ctx.fillStyle = rad === 0 ? TERRA : rad === 1 ? '#A5542F' : '#8F4A28';
      ctx.beginPath(); ctx.arc(x, y - s * 0.5, s * 0.13, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - s * 0.09, y - s * 0.36, s * 0.18, s * 0.34);
      ctx.strokeStyle = 'rgba(44,42,38,.4)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - s * 0.16, y - s * 0.30); ctx.lineTo(x - s * 0.16, y + s * 0.10);
      ctx.stroke();
    }
  }
}

function ritaPartenon(w, h) {
  grund(w, h, STEN);
  /* borgklippan */
  ctx.fillStyle = '#9A8F7C';
  ctx.fillRect(0, h * 0.58, w, h * 0.42);
  ctx.fillStyle = '#8A7F6C';
  ctx.fillRect(0, h * 0.58, w, h * 0.05);
  const cx = w * 0.5, tb = Math.min(w * 0.5, 400), ty = h * 0.56;
  /* trappsteg */
  ctx.fillStyle = '#D9D2C0';
  ctx.fillRect(cx - tb / 2, ty - h * 0.035, tb, h * 0.035);
  /* pelare */
  const n = 8, pw = tb / (n * 2.4), ph = h * 0.26;
  ctx.fillStyle = '#E8E2D2';
  for (let k = 0; k < n; k += 1) {
    const x = cx - tb / 2 + tb * (k + 0.5) / n;
    ctx.fillRect(x - pw / 2, ty - h * 0.035 - ph, pw, ph);
  }
  /* bjälklag + gavel */
  ctx.fillStyle = '#E8E2D2';
  ctx.fillRect(cx - tb / 2, ty - h * 0.035 - ph - h * 0.05, tb, h * 0.05);
  tri(cx, ty - h * 0.035 - ph - h * 0.05 - h * 0.09, ty - h * 0.035 - ph - h * 0.05, tb / 2 + pw, '#E8E2D2');
  ctx.strokeStyle = 'rgba(44,42,38,.35)'; ctx.lineWidth = 2;
  for (let k = 0; k < n; k += 1) {
    const x = cx - tb / 2 + tb * (k + 0.5) / n;
    ctx.strokeRect(x - pw / 2, ty - h * 0.035 - ph, pw, ph);
  }
}

function ritaStad(w, h) {
  grund(w, h, '#D8C894');
  /* ringmur med grind */
  ctx.strokeStyle = STEN2; ctx.lineWidth = Math.max(8, h * 0.045);
  ctx.beginPath(); ctx.moveTo(w * 0.12, h * 0.68); ctx.lineTo(w * 0.12, h * 0.40);
  ctx.lineTo(w * 0.88, h * 0.40); ctx.lineTo(w * 0.88, h * 0.68); ctx.stroke();
  /* hus av olika sort */
  const hus = [[0.22, 0.56, 0.10, STEN], [0.34, 0.50, 0.09, '#C0AA84'], [0.46, 0.58, 0.10, STEN],
               [0.60, 0.46, 0.08, STEN2], [0.72, 0.56, 0.09, '#C0AA84']];
  hus.forEach(function (p) {
    ctx.fillStyle = p[3];
    ctx.fillRect(w * p[0], h * p[1], w * p[2], h * (0.68 - p[1]));
  });
  /* torn + tempel */
  ctx.fillStyle = STEN2;
  ctx.fillRect(w * 0.53, h * 0.30, w * 0.05, h * 0.38);
  tri(w * 0.555, h * 0.30 - h * 0.05, h * 0.30, w * 0.045, STEN2);
  /* grind */
  ctx.fillStyle = '#7A6A4A';
  ctx.fillRect(w * 0.44, h * 0.56, w * 0.07, h * 0.12);
  /* åker utanför */
  ctx.fillStyle = GRON;
  ctx.fillRect(0, h * 0.70, w * 0.10, h * 0.30);
  ctx.strokeStyle = 'rgba(44,42,38,.35)'; ctx.lineWidth = 2;
  for (let k = 1; k < 4; k += 1) {
    ctx.beginPath(); ctx.moveTo(0, h * 0.70 + h * 0.30 * k / 4); ctx.lineTo(w * 0.10, h * 0.70 + h * 0.30 * k / 4);
    ctx.stroke();
  }
  sol(w * 0.90, h * 0.14, Math.min(w * 0.035, 20));
}

function ritaKilskrift(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  /* lertavla, lätt vinklad */
  ctx.save();
  ctx.translate(w * 0.44, h * 0.5);
  ctx.rotate(-0.06);
  const tb = Math.min(w * 0.56, h * 0.9), th = tb * 0.8;
  ctx.fillStyle = '#C99B66';
  ctx.beginPath(); ctx.roundRect(-tb / 2, -th / 2, tb, th, tb * 0.08); ctx.fill();
  ctx.fillStyle = '#B78954';
  ctx.beginPath(); ctx.roundRect(-tb / 2 + tb * 0.035, -th / 2 + th * 0.05, tb * 0.09, th * 0.9, 8); ctx.fill();
  /* rader av kilmärken: trekant + svans */
  const rad = 5, kolm = 6;
  for (let r = 0; r < rad; r += 1) {
    for (let k = 0; k < kolm; k += 1) {
      const x = -tb / 2 + tb * 0.18 + k * tb * 0.12;
      const y = -th / 2 + th * 0.14 + r * th * 0.17;
      ctx.fillStyle = '#6E4A22';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 9, y - 5); ctx.lineTo(x + 9, y + 5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#6E4A22'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x + 9, y); ctx.lineTo(x + 20, y - 2); ctx.stroke();
    }
  }
  ctx.restore();
  /* skrivstylus vid sidan */
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = Math.max(6, h * 0.035); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(w * 0.78, h * 0.30); ctx.lineTo(w * 0.70, h * 0.66); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(w * 0.78, h * 0.30, Math.max(4, h * 0.02), 0, Math.PI * 2); ctx.fill();
}

function ritaNilen(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  /* sand */
  ctx.fillStyle = SAND; ctx.fillRect(0, 0, w, h);
  /* översvämmad åker: gröna remsor bredvid floden */
  ctx.fillStyle = '#7FA65A';
  ctx.fillRect(w * 0.16, h * 0.52, w * 0.24, h * 0.42);
  ctx.fillRect(w * 0.62, h * 0.52, w * 0.24, h * 0.42);
  /* floden med översvämning */
  ctx.fillStyle = NIL;
  ctx.fillRect(w * 0.42, 0, w * 0.18, h);
  ctx.fillStyle = 'rgba(74,123,166,.45)';
  ctx.fillRect(w * 0.30, h * 0.55, w * 0.14, h * 0.39);
  ctx.fillRect(w * 0.58, h * 0.55, w * 0.14, h * 0.39);
  /* strömlinjer */
  ctx.strokeStyle = 'rgba(251,247,239,.7)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 5; k += 1) {
    const y = h * (0.15 + k * 0.17);
    ctx.beginPath(); ctx.moveTo(w * 0.45, y);
    ctx.quadraticCurveTo(w * 0.51, y - 6, w * 0.57, y); ctx.stroke();
  }
  /* vass + palmer på bankerna */
  ctx.strokeStyle = GRON; ctx.lineWidth = 3;
  for (let k = 0; k < 6; k += 1) {
    const x = w * (0.18 + k * 0.035);
    ctx.beginPath(); ctx.moveTo(x, h * 0.92); ctx.lineTo(x + 2, h * 0.80); ctx.stroke();
  }
  palm(w * 0.22, h * 0.90, h * 0.16);
  palm(w * 0.78, h * 0.92, h * 0.18);
  sol(w * 0.10, h * 0.14, Math.min(w * 0.035, 20));
}

function ritaMonument(w, h) {
  grund(w, h, SAND);
  /* pyramid under bygge: trappa uppåt */
  const cx = w * 0.46, bas = h * 0.70, bw = Math.min(w * 0.34, 320);
  ctx.fillStyle = '#CBB078';
  for (let k = 5; k >= 1; k -= 1) {
    const b = bw * (k / 6), bh = h * 0.075;
    ctx.fillRect(cx - b / 2, bas - k * bh, b, bh);
  }
  /* byggfrepp på toppen */
  ctx.fillStyle = STEN2;
  ctx.fillRect(cx - bw * 0.09, bas - 5 * h * 0.075, bw * 0.18, h * 0.075);
  /* ramp upp till höger */
  ctx.fillStyle = '#D9C08F';
  ctx.beginPath(); ctx.moveTo(cx + bw * 0.5, bas);
  ctx.lineTo(cx + w * 0.16, bas - 5 * h * 0.075 - h * 0.02);
  ctx.lineTo(cx + w * 0.16 + 16, bas - 5 * h * 0.075 - h * 0.02);
  ctx.lineTo(cx + bw * 0.5 + 26, bas);
  ctx.closePath(); ctx.fill();
  /* släde med stenblock och dragna arbetare */
  ctx.fillStyle = STEN2;
  ctx.fillRect(w * 0.70, h * 0.60, w * 0.08, h * 0.08);
  ctx.strokeStyle = 'rgba(44,42,38,.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w * 0.70, h * 0.63); ctx.lineTo(w * 0.66, h * 0.66); ctx.stroke();
  figur(w * 0.62, h * 0.70, h * 0.16, INK);
  figur(w * 0.575, h * 0.70, h * 0.16, INK);
  sol(w * 0.12, h * 0.16, Math.min(w * 0.035, 20));
}

function ritaYrken(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  /* fyra yrkeskvadrar: bygg, skriv, odla, lera */
  const ruta = [
    { x: 0.06, y: 0.14, ikon: 'hammare', txt: 'bygg' },
    { x: 0.52, y: 0.14, ikon: 'skriv', txt: 'skriv' },
    { x: 0.06, y: 0.56, ikon: 'vaxt', txt: 'odla' },
    { x: 0.52, y: 0.56, ikon: 'kruka', txt: 'lera' }
  ];
  const rw = Math.min(w * 0.42, 300), rh = rw * 0.78;
  ruta.forEach(function (p) {
    const x = w * p.x, y = h * p.y;
    ctx.fillStyle = '#F3EAD6';
    ctx.beginPath(); ctx.roundRect(x, y, rw, rh, 14); ctx.fill();
    ctx.strokeStyle = STEN2; ctx.lineWidth = 3; ctx.stroke();
    const cx = x + rw / 2, cy = y + rh / 2, s = Math.min(rw, rh) * 0.3;
    if (p.ikon === 'hammare') {
      ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.4, cy + s * 0.5); ctx.lineTo(cx + s * 0.3, cy - s * 0.4); ctx.stroke();
      ctx.fillStyle = STEN2;
      ctx.fillRect(cx + s * 0.05, cy - s * 0.75, s * 0.55, s * 0.4);
    } else if (p.ikon === 'skriv') {
      ctx.fillStyle = '#C99B66';
      ctx.beginPath(); ctx.roundRect(cx - s * 0.55, cy - s * 0.45, s * 1.1, s * 0.9, s * 0.12); ctx.fill();
      ctx.strokeStyle = '#6E4A22'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.3, cy); ctx.lineTo(cx + s * 0.3, cy - s * 0.15); ctx.stroke();
    } else if (p.ikon === 'vaxt') {
      ctx.strokeStyle = GRON; ctx.lineWidth = Math.max(3, s * 0.1); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.6); ctx.lineTo(cx, cy - s * 0.55); ctx.stroke();
      ctx.fillStyle = GULD;
      for (let k = -1; k <= 1; k += 1) {
        ctx.beginPath(); ctx.ellipse(cx + k * s * 0.28, cy - s * 0.2 - Math.abs(k) * s * 0.05,
          s * 0.14, s * 0.07, k * 0.8, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.fillStyle = TERRA;
      ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.1, s * 0.42, s * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9A4F28';
      ctx.fillRect(cx - s * 0.18, cy - s * 0.62, s * 0.36, s * 0.14);
    }
    ctx.fillStyle = '#6E6758';
    ctx.font = '600 ' + Math.round(Math.min(rw * 0.10, 17)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.txt, cx, y + rh - 10);
  });
}

function ritaAten(w, h) {
  grund(w, h, '#C8C1AE');
  /* Pnyx-höjden: halvcirkel av bänkrader */
  const cx = w * 0.52, cy = h * 0.62, r = Math.min(w * 0.30, h * 0.46);
  ctx.strokeStyle = STEN2; ctx.lineWidth = Math.max(4, h * 0.02);
  for (let k = 1; k <= 4; k += 1) {
    ctx.beginPath(); ctx.arc(cx, cy, r * (k / 4.6), Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  /* talarplattform */
  ctx.fillStyle = '#8A7F6C';
  ctx.fillRect(cx - w * 0.045, cy - h * 0.10, w * 0.09, h * 0.10);
  /* talare */
  figur(cx, cy - h * 0.10, h * 0.15, INK);
  /* medborgare som prickar på bänkarna */
  ctx.fillStyle = BLA;
  for (let k = 0; k < 14; k += 1) {
    const a = Math.PI * 1.1 + (k / 13) * Math.PI * 0.8;
    const rr = r * (0.35 + (k % 3) * 0.22);
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.55, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  sol(w * 0.10, h * 0.16, Math.min(w * 0.035, 20));
}

function ritaAkvedukt(w, h) {
  grund(w, h, '#D8C894');
  /* dal */
  ctx.fillStyle = '#B9AE93';
  ctx.beginPath(); ctx.moveTo(0, h * 0.86);
  ctx.quadraticCurveTo(w * 0.5, h * 0.60, w, h * 0.86);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
  /* pilar med bågar */
  const x0 = w * 0.08, x1 = w * 0.92, top = h * 0.34;
  ctx.fillStyle = STEN;
  ctx.fillRect(x0, top, x1 - x0, h * 0.06);
  const n = 5, bw = (x1 - x0) / n;
  for (let k = 0; k < n; k += 1) {
    const px = x0 + k * bw;
    ctx.fillStyle = STEN;
    ctx.fillRect(px + bw * 0.08, top + h * 0.06, bw * 0.16, h * 0.42);
    ctx.fillRect(px + bw * 0.76, top + h * 0.06, bw * 0.16, h * 0.42);
    /* bågen emellan */
    ctx.fillStyle = '#B9AE93';
    ctx.beginPath();
    ctx.moveTo(px + bw * 0.24, h * 0.80);
    ctx.lineTo(px + bw * 0.24, top + h * 0.20);
    ctx.quadraticCurveTo(px + bw * 0.5, top + h * 0.02, px + bw * 0.76, top + h * 0.20);
    ctx.lineTo(px + bw * 0.76, h * 0.80);
    ctx.closePath(); ctx.fill();
  }
  /* vatten i kanalen */
  ctx.fillStyle = NIL;
  ctx.fillRect(x0, top - h * 0.035, x1 - x0, h * 0.035);
  ctx.strokeStyle = 'rgba(251,247,239,.8)'; ctx.lineWidth = 2;
  for (let k = 0; k < 5; k += 1) {
    const x = x0 + (x1 - x0) * (k + 0.5) / 5;
    ctx.beginPath(); ctx.moveTo(x - 8, top - h * 0.018); ctx.lineTo(x + 8, top - h * 0.018); ctx.stroke();
  }
}

function ritaPapper(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  /* ark av papper, lätt vinklat */
  ctx.save();
  ctx.translate(w * 0.44, h * 0.52);
  ctx.rotate(0.05);
  const pw = Math.min(w * 0.44, h * 0.95), ph = pw * 0.78;
  ctx.fillStyle = VIT;
  ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(44,42,38,.4)'; ctx.lineWidth = 2; ctx.stroke();
  /* bläckstreck i rader */
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let r = 0; r < 4; r += 1) {
    const y = -ph / 2 + ph * (0.22 + r * 0.2);
    ctx.beginPath(); ctx.moveTo(-pw * 0.32, y);
    ctx.quadraticCurveTo(-pw * 0.1, y - 4, pw * 0.05, y + 2);
    ctx.stroke();
  }
  ctx.restore();
  /* pensel diagonalt */
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = Math.max(6, h * 0.035);
  ctx.beginPath(); ctx.moveTo(w * 0.80, h * 0.22); ctx.lineTo(w * 0.70, h * 0.62); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, h * 0.018);
  ctx.beginPath(); ctx.moveTo(w * 0.70, h * 0.62); ctx.lineTo(w * 0.685, h * 0.68); ctx.stroke();
  /* bläckfat */
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.ellipse(w * 0.82, h * 0.82, w * 0.055, h * 0.045, 0, 0, Math.PI * 2); ctx.fill();
}

function ritaKalender(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5, cy = h * 0.5, r = Math.min(w * 0.28, h * 0.42);
  /* tolv tårtbitar, juli och augusti i guld */
  for (let k = 0; k < 12; k += 1) {
    const a0 = -Math.PI / 2 + k * Math.PI / 6, a1 = a0 + Math.PI / 6;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1); ctx.closePath();
    ctx.fillStyle = (k === 6 || k === 7) ? GULD : '#E4D7B4';
    ctx.fill();
    ctx.strokeStyle = VIT; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
  ctx.fillStyle = VIT; ctx.fill(); ctx.strokeStyle = STEN2; ctx.stroke();
  /* text vid de två gula bitarna */
  ctx.fillStyle = INK;
  ctx.font = '700 ' + Math.round(Math.min(r * 0.22, 22)) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('juli', cx + r * 0.20, cy - r * 0.95);
  ctx.fillText('augusti', cx + r * 0.75, cy - r * 0.72);
}

function ritaFackla(w, h) {
  ctx.fillStyle = HIMMEL; ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5;
  /* fackelskaft och skål */
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = Math.max(8, h * 0.05); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, h * 0.88); ctx.lineTo(cx, h * 0.46); ctx.stroke();
  ctx.fillStyle = STEN2;
  ctx.beginPath(); ctx.roundRect(cx - w * 0.045, h * 0.40, w * 0.09, h * 0.09, 6); ctx.fill();
  /* låga: två tårar */
  function laga(y, ww, farg) {
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.moveTo(cx, y);
    ctx.quadraticCurveTo(cx - ww, y - h * 0.10, cx - ww * 0.35, y - h * 0.24);
    ctx.quadraticCurveTo(cx, y - h * 0.36, cx + ww * 0.35, y - h * 0.24);
    ctx.quadraticCurveTo(cx + ww, y - h * 0.10, cx, y);
    ctx.fill();
  }
  laga(h * 0.42, w * 0.055, '#E88A3A');
  laga(h * 0.40, w * 0.032, GULD);
  /* fem ringar över facklan */
  const rr = Math.min(w * 0.035, 16), ry = h * 0.16;
  ctx.lineWidth = 3.5;
  for (let k = 0; k < 5; k += 1) {
    const x = cx + (k - 2) * rr * 2.3, y = ry + (k % 2 ? rr * 0.5 : 0);
    ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.stroke();
  }
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const bil = uppgift() ? uppgift().bil : 'pyramid';
  const ritare = {
    pyramid: ritaPyramid, ziggurat: ritaZiggurat, indus: ritaIndus, arme: ritaArme,
    partenon: ritaPartenon, stad: ritaStad, kilskrift: ritaKilskrift, nilen: ritaNilen,
    monument: ritaMonument, yrken: ritaYrken, aten: ritaAten, akvedukt: ritaAkvedukt,
    papper: ritaPapper, kalender: ritaKalender, fackla: ritaFackla
  }[bil] || ritaPyramid;
  ritare(w, h);
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  if (!box) return;
  box.innerHTML = '';
  box.setAttribute('aria-label', 'Fråga ' + (S.i + 1) + ' av ' + niva().uppgifter.length);
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = D.fraga(u);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  /* svarsalternativen blandas så att rätt svar inte alltid står först */
  const alt = D.alternativ(u);
  const ordning = alt.map(function (_, k) { return k; });
  for (let k = ordning.length - 1; k > 0; k -= 1) {
    const j = Math.floor(Math.random() * (k + 1));
    const tmp = ordning[k]; ordning[k] = ordning[j]; ordning[j] = tmp;
  }
  ordning.forEach(function (k) {
    const a = alt[k];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = a.t;
    b.addEventListener('click', function () { tryck(a, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(D.fraga(u));
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(true);
  if (!tyst) tala(niva().intro);
}

function tryck(a, b) {
  if (S.klar) return;
  const u = uppgift();
  if (a.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = D.bra(u);
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(D.bra(u));
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / ANTAL) * 100));
    visaPrickar();
    visaNasta();
    layout();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = D.fel1(niva());
    $('#svarText').className = '';
    tala(D.fel1(niva()));
    return;
  }
  S.klar = true;
  $('#svarText').textContent = D.fel2(u);
  $('#svarText').className = '';
  tala(D.fel2(u));
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.svar + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  visaNasta();
  layout();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, ANTAL: ANTAL, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout, rita: rita };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();

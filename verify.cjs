/* verify.cjs – kontrollerar Högkulturernas faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.HK;
const fel = [];

/* handskrivet facit, oberoende av data.js: rätt svar först i varje rad */
const FACIT = [
  ['Egypten', 'Mesopotamien', 'Kina'],
  ['Mesopotamien', 'Grekland', 'Maya'],
  ['Indusdalen', 'Egypten', 'Mesopotamien'],
  ['Kina', 'Grekland', 'Egypten'],
  ['Grekland', 'Indusdalen', 'Maya'],
  ['Städer, skrift och speciella yrkesgrupper', 'En grupp som flyttar runt och jagar', 'Ett folk utan hus och utan lager'],
  ['Man behövde minnas skördar, affärer och lagar', 'Man ville skriva vykort', 'Prästerna tävlade i att skriva snabbast'],
  ['Översvämningen gav god jord varje år', 'Nilen var isfri året runt', 'Där fanns ingen öken alls'],
  ['Staten kunde samla tiotusentals till ett gemensamt arbete', 'Det gick snabbast', 'Man hade inga andra gärningar'],
  ['Vissa byggde, andra skrev, tredje odlade', 'Alla gjorde precis samma jobb', 'Bara kungen arbetade'],
  ['Demokratin: medborgare röstar om frågorna', 'Att en kung bestämmer allting', 'Att bara präster får läsa'],
  ['Romersk rätt: grunderna i dagens lagar', 'Utforskningen av rymden', 'Privatbilen'],
  ['Papperet', 'Bensinpumpen', 'Kylskåpet'],
  ['Från antikens Rom och kejsarna Julius och Augustus', 'Från antikens Maya', 'Från vikingatiden'],
  ['Från antikens Grekland, återupptagna 1896', 'Från antikens Egypten', 'Från medeltidens Europa']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  if (!nv.intro || nv.intro.length < 25) fel.push(`nivå ${ni + 1}: intro saknas`);
  if (!nv.fel1 || nv.fel1.length < 25) fel.push(`nivå ${ni + 1}: fel-ledtråd saknas`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.alt.length !== 3) fel.push(`uppgift ${i + 1}: ${u.alt.length} alternativ`);
    if (u.svar !== 0) fel.push(`uppgift ${i + 1}: rätt index ${u.svar}, väntat 0`);
    if (JSON.stringify(u.alt) !== JSON.stringify(FACIT[i])) fel.push(`uppgift ${i + 1}: alternativen stämmer inte med facit`);
    if (new Set(u.alt).size !== u.alt.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    const ratt = u.alt[u.svar];
    if (u.q.toLowerCase().includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen är för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen är för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
    const alt = D.alternativ(u);
    if (alt.filter((a) => a.ratt).length !== 1) fel.push(`uppgift ${i + 1}: alternativ() märker inte exakt ett rätt`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta: de påståenden appen bygger på */
const text = alla.map((u) => u.bra + ' ' + u.fel2).join(' ').toLowerCase();
[['giza', 'Giza nämns inte'], ['qin shi huangdi', 'kejsaren Qin Shi Huangdi nämns inte'],
 ['mohenjo-daro', 'Mohenjo-daro nämns inte'], ['eufrat', 'Eufrat och Tigris nämns inte'],
 ['4 500 år', 'pyramidernas ålder nämns inte'], ['kilskrift', 'kilskriften nämns inte'], ['handynastin', 'Handynastin nämns inte vid papperet'], ['romersk rätt', 'romersk rätt nämns inte'],
 ['776 f.kr.', 'Olympias årtaal nämns inte'], ['1896', 'återupptagandet 1896 nämns inte'],
 ['julianska kalendern', 'julianska kalendern nämns inte'], ['akropolis', 'Akropolis nämns inte']]
  .forEach(([ord, varning]) => { if (!text.includes(ord)) fel.push(varning); });

/* scenerna finns i app.js */
const bilNamn = ['pyramid', 'ziggurat', 'indus', 'arme', 'partenon', 'stad', 'kilskrift',
  'nilen', 'monument', 'yrken', 'aten', 'akvedukt', 'papper', 'kalender', 'fackla'];
const ritaNamn = ['ritaPyramid', 'ritaZiggurat', 'ritaIndus', 'ritaArme', 'ritaPartenon',
  'ritaStad', 'ritaKilskrift', 'ritaNilen', 'ritaMonument', 'ritaYrken', 'ritaAten',
  'ritaAkvedukt', 'ritaPapper', 'ritaKalender', 'ritaFackla'];
const bilen = alla.map((u) => u.bil);
if (JSON.stringify(bilen) !== JSON.stringify(bilNamn)) fel.push('bil-nycklarna är inte pyramid…fackla i ordning: ' + bilen.join(','));
ritaNamn.forEach((f) => { if (!appjs().includes('function ' + f)) fel.push(`${f} saknas i app.js`); });
function appjs() { return fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8'); }

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });
if (mp3.length - (fs.existsSync(path.join(__dirname, 'public/ljud/ATTRIBUTION.txt')) ? 0 : 0) !== Object.keys(ROST).length) {
  fel.push(`antal mp3-filer (${mp3.length}) stämmer inte med antal repliker (${Object.keys(ROST).length})`);
}

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js', 'public/ljud/rosten.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html + scriptordning + kotten */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Framväxten av högkulturer i olika delar av världen, till exempel i Afrika, Amerika och Asien. Antiken, dess utmärkande drag som epok och dess betydelse för vår egen tid.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('HI.7-9.1.1')) fel.push('Lgr22-koden saknas i index.html');
['ljud/lines.js', 'ljud/rosten.js', 'data.js', 'app.js'].forEach((s, k, arr) => {
  if (k && html.indexOf(arr[k - 1]) > html.indexOf(s)) fel.push(`scriptordningen: ${arr[k - 1]} kommer efter ${s}`);
});
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');
if (!html.includes('lang="sv"')) fel.push('lang="sv" saknas');

/* manifest + ikoner finns */
['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.svg', 'site.webmanifest']
  .forEach((f) => { if (!fs.existsSync(path.join(__dirname, 'public', f))) fel.push(`ikonen ${f} saknas`); });

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);

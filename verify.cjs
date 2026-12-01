/* verify.cjs – kontrollerar Smittskyddet mot en HANDSKRIVEN faktatabell,
   oberoende av appens egen data. Kör: node verify.cjs */
const path = require('path');
const fs = require('fs');
global.window = {};
require(path.join(__dirname, 'public', 'data.js'));
const D = global.window.SK;

let fel = 0;
function kolla(villkor, msg) { if (!villkor) { console.log('FEL:', msg); fel++; } }

/* ---------- 1. den handskrivna facitlistan ----------
   Ett rad per fall, i ordning: vilken åtgärd som FAKTISKT hjälper.
   Skriven ur smittskyddskunskap (1177 / Folkhälsomyndigheten), inte ur data.js. */
const FACIT = [
  /* Nivå 1 */
  'antibiotika', // halsfluss, streptokocker = bakterier
  'vila',        // vanlig förkylning = virus
  'antibiotika', // bakteriell öroninflammation
  'vila',        // influensa = virus
  'antibiotika', // smutsigt sår kan bli bakterieinfektion
  /* Nivå 2 */
  'kur',         // fullfölj hela kuren – annars resistens
  'vaccin',      // mässling är ett virus – vaccin förebygger
  'antibiotika', // hundbett kan föra in bakterier djupt
  'vila',        // förkylning = virus, antibiotika hjälper inte
  'vaccin',      // HPV-vaccin förebygger
  /* Nivå 3 */
  'tvatta',      // toalett -> mat: tvätta händerna
  'hemma',       // feber: stanna hemma
  'tvatta',      // hostade i handen: tvätta händerna
  'hemma',       // magsjuka smittar – stanna hemma
  'vaccin'       // influensavaccin är förebyggande
];

/* ---------- 2. fallen ---------- */
const ATGARD_NAMES = new Set(Object.keys(D.ATGARD));
kolla(D.FALL.length === 15, 'antal fall ska vara 15, är ' + D.FALL.length);
kolla(FACIT.length === D.FALL.length, 'facitlistan har fel längd');
let antalPerNiva = { 1: 0, 2: 0, 3: 0 };
const ikoner = new Set(['hals', 'nasa', 'sar', 'hand', 'mat', 'spruta']);

D.FALL.forEach((f, i) => {
  const n = i + 1;
  antalPerNiva[f.niva] = (antalPerNiva[f.niva] || 0) + 1;
  kolla(f.ratt === FACIT[i], `fall ${n}: rätt åtgärd är ${f.ratt} men facit säger ${FACIT[i]}`);
  kolla(ATGARD_NAMES.has(f.ratt), `fall ${n}: rätt åtgärd "${f.ratt}" finns inte bland åtgärderna`);
  kolla(Array.isArray(f.alt) && f.alt.length === 3, `fall ${n}: ska ha exakt tre kort`);
  kolla(f.alt.includes(f.ratt), `fall ${n}: rätt kort finns inte bland de tre`);
  kolla(new Set(f.alt).size === 3, `fall ${n}: korten är inte tre olika`);
  f.alt.forEach((k) => kolla(ATGARD_NAMES.has(k), `fall ${n}: okänd åtgärd "${k}"`));
  kolla(typeof f.fraga === 'string' && f.fraga.length > 20, `fall ${n}: frågan är för kort`);
  kolla(typeof f.forkl === 'string' && f.forkl.length > 20, `fall ${n}: förklaringen är för kort`);
  kolla(ikoner.has(f.ikon), `fall ${n}: okänd ikon "${f.ikon}"`);
  /* frågan får inte avslöja vilken åtgärd som är rätt genom att nämna den
     (undantag: vaccin-fallen, där sköterskan med rätta erbjuder vaccinet) */
  const rattNamn = D.ATGARD[f.ratt].toLowerCase();
  if (f.ratt !== 'vaccin') {
    kolla(!f.fraga.toLowerCase().includes(rattNamn), `fall ${n}: frågan nämner rätt åtgärd`);
  }
  /* förklaringen ska säga varför – bär minst ett av nyckelorden */
  kolla(/virus|bakteri|antibiotika|vaccin|smitta|tvätta|hemma|resistens|sår|kuren/i.test(f.forkl),
    `fall ${n}: förklaringen förklarar inte varför`);
});

kolla(antalPerNiva[1] === 5 && antalPerNiva[2] === 5 && antalPerNiva[3] === 5,
  'varje nivå ska ha fem fall, har ' + JSON.stringify(antalPerNiva));

/* ---------- 3. rätt svar får inte vara samma åtgärd hela tiden ---------- */
D.FALL.filter((f) => f.niva === 1).forEach((f, i) => {
  const unika = new Set(D.FALL.filter((x) => x.niva === 1).map((x) => x.ratt));
  kolla(unika.size >= 2, 'nivå 1 varierar inte rätt svar');
});

/* ---------- 4. åtgärderna ---------- */
Object.keys(D.ATGARD).forEach((k) => {
  kolla(typeof D.ATGARD_TEXT[k] === 'string' && D.ATGARD_TEXT[k].length > 5,
    `åtgärden ${k} saknar förklaringstext`);
});

/* ---------- 5. rösten: varje mening har en fil, ingen talsyntes i koden ---------- */
const meningar = D.allaMeningar();
kolla(new Set(meningar).size === meningar.length, 'samma mening upprepas i listan');
const linesPath = path.join(__dirname, 'public', 'ljud', 'lines.js');
if (fs.existsSync(linesPath)) {
  const txt = fs.readFileSync(linesPath, 'utf8');
  const rost = JSON.parse(txt.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));
  meningar.forEach((m) => {
    kolla(!!rost[m], 'saknar mp3: ' + m.slice(0, 60));
    if (rost[m]) kolla(fs.existsSync(path.join(__dirname, 'public', 'ljud', rost[m] + '.mp3')),
      'mp3-filen finns inte: ' + rost[m]);
  });
  console.log('röster kontrollerade: ' + meningar.length);
} else {
  console.log('OBS: public/ljud/lines.js saknas – kör generate.py + mp3.py först');
}

const kod = ['public/app.js', 'public/index.html'].map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
kolla(!/speechSynthesis/.test(kod), 'koden innehåller speechSynthesis (förbjudet)');

/* ---------- 6. rätt/ fel-vägen finns ---------- */
kolla(D.FRASER.fel1 && D.FRASER.fel2, 'felvägens texter saknas');
kolla(D.FRASER.niva.length === 3, 'det ska finnas tre nivåtexter');

console.log(fel === 0 ? 'ALLA KONTROLLER OK' : fel + ' FEL');
process.exit(fel === 0 ? 0 : 1);

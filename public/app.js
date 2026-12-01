/* app.js – Smittskyddet. Biologi åk 7–9: virus, bakterier, infektioner, smittspridning
   och antibiotikaresistens (BI.7-9.2.2). Ett fall i taget, tre åtgärdskort, ett rätt. */
(function () {
'use strict';
const D = window.SK;
const ATGARD = D.ATGARD, ATGARD_TEXT = D.ATGARD_TEXT, FALL = D.FALL, FRASER = D.FRASER;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 1,
  upp: [], i: 0,
  stjarnor: [0, 0, 0],
  svarat: false,
  fel: 0,
  ljud: true,
  puls: null,          // åtgärdsnyckel som pulserar
  last: 0
};

/* ---------- röst: bara färdiga mp3-filer, ingen talsyntes ---------- */
function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- Kotten (samma figur som i Kotten-familjen, fem uttryck) ---------- */
function kotten(uttryck) {
  const mun = { glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2', hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0', nyfiken: 'M46 64 a10 10 0 0 0 20 0' }[uttryck] || 'M40 62 q20 16 40 0';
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

/* ---------- scenbilderna ritade i kod – särskilda silhuetter ---------- */
const SCEN = {
  /* hals: huvud i profil med röd hals */
  hals: () => `<svg viewBox="0 0 140 120" role="img" aria-label="En hals">
    <rect x="34" y="86" width="72" height="30" rx="8" fill="#EAD9BC"/>
    <path d="M52 34 a26 26 0 1 0 -4 52 h30 v-38 a26 26 0 0 0 -26 -14z" fill="#F0D9B0"/>
    <circle cx="42" cy="52" r="5" fill="#2C2A26"/>
    <path d="M40 70 q12 10 22 4" stroke="#B98A5A" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="78" cy="60" rx="12" ry="20" fill="#D6554A"/>
    <circle cx="86" cy="46" r="7" fill="#C9453D"/><circle cx="86" cy="74" r="7" fill="#C9453D"/>
  </svg>`,
  /* nasa: ansikte med näsa och små droppar */
  nasa: () => `<svg viewBox="0 0 140 120" role="img" aria-label="Ett ansikte med nysningar">
    <circle cx="66" cy="58" r="40" fill="#F0D9B0"/>
    <circle cx="52" cy="48" r="5" fill="#2C2A26"/><circle cx="80" cy="48" r="5" fill="#2C2A26"/>
    <path d="M66 56 q10 6 4 14 q-6 4 -10 0z" fill="#E0BE8C"/>
    <path d="M52 76 q14 10 28 0" stroke="#B98A5A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g fill="#7FB6D9"><circle cx="112" cy="52" r="5"/><circle cx="124" cy="64" r="4"/><circle cx="114" cy="76" r="3.4"/></g>
  </svg>`,
  /* sar: ett sår med plåster */
  sar: () => `<svg viewBox="0 0 140 120" role="img" aria-label="Ett sår med plåster">
    <rect x="30" y="38" width="80" height="26" rx="13" fill="#F0D9B0"/>
    <rect x="30" y="62" width="80" height="26" rx="13" fill="#EAD0A4"/>
    <rect x="58" y="30" width="26" height="66" rx="12" fill="#F5E4C8" stroke="#D9BE93" stroke-width="3"/>
    <circle cx="64" cy="52" r="2.6" fill="#B98A5A"/><circle cx="78" cy="52" r="2.6" fill="#B98A5A"/>
    <circle cx="64" cy="72" r="2.6" fill="#B98A5A"/><circle cx="78" cy="72" r="2.6" fill="#B98A5A"/>
    <ellipse cx="99" cy="46" rx="8" ry="6" fill="#D6554A" opacity=".85"/>
  </svg>`,
  /* hand: tvättad hand med bubblor */
  hand: () => `<svg viewBox="0 0 140 120" role="img" aria-label="En hand">
    <rect x="58" y="44" width="14" height="52" rx="7" fill="#F0D9B0"/>
    <rect x="72" y="34" width="14" height="62" rx="7" fill="#F0D9B0"/>
    <rect x="86" y="44" width="14" height="52" rx="7" fill="#F0D9B0"/>
    <rect x="100" y="56" width="14" height="40" rx="7" fill="#F0D9B0"/>
    <rect x="52" y="62" width="70" height="40" rx="16" fill="#F0D9B0"/>
    <rect x="40" y="60" width="16" height="34" rx="8" fill="#EAD0A4" transform="rotate(-24 48 77)"/>
    <g fill="#9CCFE6"><circle cx="34" cy="34" r="9"/><circle cx="52" cy="22" r="6"/><circle cx="26" cy="58" r="5"/><circle cx="66" cy="16" r="4"/></g>
  </svg>`,
  /* mat: tallrik med kyckling */
  mat: () => `<svg viewBox="0 0 140 120" role="img" aria-label="En tallrik">
    <circle cx="70" cy="62" r="46" fill="#EFE6D6"/><circle cx="70" cy="62" r="34" fill="#FBF7EF"/>
    <path d="M58 60 q-10 -14 6 -18 q16 -4 18 10 q2 12 -10 14 q-12 2 -14 -6z" fill="#D9A05B"/>
    <path d="M80 50 q8 -6 12 2" stroke="#FBF7EF" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 80 q20 10 40 0" stroke="#C9BBA4" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`,
  /* spruta: vaccinspruta */
  spruta: () => `<svg viewBox="0 0 140 120" role="img" aria-label="En spruta">
    <rect x="18" y="50" width="16" height="20" rx="4" fill="#9CCFE6"/>
    <rect x="34" y="34" width="12" height="52" rx="4" fill="#BFD8E6"/>
    <rect x="46" y="30" width="52" height="60" rx="8" fill="#FBF7EF" stroke="#9CB6C4" stroke-width="4"/>
    <rect x="52" y="46" width="40" height="28" rx="4" fill="#7FB6D9" opacity=".65"/>
    <rect x="46" y="52" width="6" height="16" fill="#9CB6C4"/>
    <rect x="98" y="52" width="18" height="16" rx="4" fill="#BFD8E6"/>
    <path d="M116 60 h16" stroke="#6E7F8A" stroke-width="4" stroke-linecap="round"/>
    <g fill="#7FB6D9"><circle cx="130" cy="70" r="3"/><circle cx="126" cy="78" r="2.4"/></g>
  </svg>`
};

/* åtgärdskortens ikoner */
const IKON = {
  antibiotika: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Antibiotika"><g transform="rotate(-32 50 50)">
    <rect x="22" y="38" width="56" height="24" rx="12" fill="#C9453D"/>
    <path d="M50 38 h16 a12 12 0 0 1 0 24 h-16z" fill="#FBF7EF" stroke="#C9453D" stroke-width="2"/>
    </g></svg>`,
  vaccin: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Vaccin"><g transform="rotate(-40 50 50)">
    <rect x="40" y="20" width="20" height="52" rx="6" fill="#FBF7EF" stroke="#7FB6D9" stroke-width="4"/>
    <rect x="44" y="34" width="12" height="34" rx="3" fill="#7FB6D9" opacity=".7"/>
    <rect x="34" y="14" width="32" height="8" rx="4" fill="#7FB6D9"/>
    <path d="M50 72 v10" stroke="#6E7F8A" stroke-width="4" stroke-linecap="round"/>
    </g></svg>`,
  vila: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Vila och vätska">
    <rect x="20" y="52" width="60" height="26" rx="8" fill="#FBF7EF" stroke="#2E7D4F" stroke-width="4"/>
    <rect x="26" y="44" width="22" height="12" rx="6" fill="#E8B94A"/>
    <path d="M60 30 q4 -8 10 -6" stroke="#B9C4CC" stroke-width="4" fill="none" stroke-linecap="round"/>
    <text x="66" y="34" font-size="26" font-weight="800" fill="#2E7D4F">Z</text></svg>`,
  tvatta: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Tvätta händerna">
    <rect x="38" y="34" width="9" height="34" rx="4.5" fill="#F0D9B0"/>
    <rect x="47" y="28" width="9" height="40" rx="4.5" fill="#F0D9B0"/>
    <rect x="56" y="34" width="9" height="34" rx="4.5" fill="#F0D9B0"/>
    <rect x="34" y="44" width="44" height="34" rx="14" fill="#F0D9B0"/>
    <rect x="26" y="46" width="11" height="24" rx="5.5" fill="#EAD0A4" transform="rotate(-24 31 58)"/>
    <g fill="#7FB6D9"><circle cx="30" cy="24" r="7"/><circle cx="46" cy="16" r="5"/><circle cx="22" cy="40" r="4"/></g></svg>`,
  hemma: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Stanna hemma">
    <path d="M50 18 L84 48 H70 v34 H30 V48 H16z" fill="#FBF7EF" stroke="#2E7D4F" stroke-width="4" stroke-linejoin="round"/>
    <rect x="42" y="58" width="16" height="24" rx="3" fill="#E8B94A"/></svg>`,
  kur: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Fullfölj hela kuren">
    <rect x="20" y="34" width="60" height="26" rx="13" fill="#C9453D"/>
    <path d="M50 34 h17 a13 13 0 0 1 0 26 h-17z" fill="#FBF7EF" stroke="#C9453D" stroke-width="2"/>
    <path d="M30 72 l10 10 l20 -22" stroke="#2E7D4F" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

/* ---------- HUD ---------- */
function ritaHud() {
  $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
  $('#stjarnText').textContent = S.stjarnor[S.niva - 1];
  const n = S.upp.length;
  let html = '';
  for (let k = 0; k < n; k++) {
    const cls = k < S.i ? 'gjord' : (k === S.i ? 'nu' : '');
    html += `<i class="${cls}"></i>`;
  }
  $('#prickar').innerHTML = html;
}

/* ---------- nivå ---------- */
function startaNiva(n) {
  S.niva = n;
  S.upp = FALL.filter((f) => f.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#ruta').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  window.skolappar?.event('level', n);
  tala(FRASER.niva[n - 1]);
  ritaUppgift();
}

/* ---------- uppgiften ---------- */
function ritaUppgift() {
  const f = S.upp[S.i];
  S.svarat = false;
  S.fel = 0;
  S.puls = null;
  $('#fragText').textContent = f.fraga;
  $('#scen').innerHTML = `<div class="fallkort" role="group" aria-label="Fallet">${SCEN[f.ikon]()}</div>`;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  let html = '';
  f.alt.forEach((k) => {
    html += `<button class="atg" type="button" data-atg="${k}" aria-label="${ATGARD[k]}">
      <span class="ik">${IKON[k]()}</span><span class="namn">${ATGARD[k]}</span></button>`;
  });
  $('#atgard').innerHTML = html;
  $('#nastarad').hidden = true;
  $('#nasta').hidden = true;
  ritaHud();
}

/* ---------- svara ---------- */
function svara(k) {
  if (S.svarat) return;
  const f = S.upp[S.i];
  const ratt = k === f.ratt;
  if (ratt) {
    S.svarat = true;
    S.stjarnor[S.niva - 1] += (S.fel === 0 ? 1 : 0);
    document.querySelectorAll('.atg').forEach((b) => {
      if (b.dataset.atg === f.ratt) b.classList.add('ratt');
      b.disabled = true;
    });
    $('#svarText').className = 'ratt';
    $('#svarText').textContent = f.forkl;
    tala(f.forkl);
    window.skolappar?.event('round_done', 100);
    $('#nastarad').hidden = false;
    $('#nasta').hidden = false;
    $('#nasta').focus();
  } else {
    S.fel += 1;
    const b = document.querySelector(`.atg[data-atg="${k}"]`);
    if (b) { b.classList.add('fel'); setTimeout(() => b.classList.remove('fel'), 700); }
    $('#svarText').className = 'fel';
    if (S.fel === 1) {
      $('#svarText').textContent = FRASER.fel1;
      tala(FRASER.fel1);
    } else {
      S.svarat = true;
      const hjalp = D.hjalperText(f.ratt);
      $('#svarText').textContent = hjalp + ' ' + f.forkl;
      tala(FRASER.fel2);
      setTimeout(() => tala(hjalp), 1400);
      window.skolappar?.event('hint');
      document.querySelectorAll('.atg').forEach((x) => {
        if (x.dataset.atg === f.ratt) { x.classList.add('ratt', 'puls'); }
        x.disabled = true;
      });
      setTimeout(() => tala(f.forkl), 1500);
      $('#nastarad').hidden = false;
      $('#nasta').hidden = false;
    }
  }
  ritaHud();
}

/* ---------- nästa ---------- */
function nasta() {
  S.i += 1;
  if (S.i >= S.upp.length) { ruta(); return; }
  ritaUppgift();
  window.skolappar?.event('round_start');
}

/* ---------- slutruta ---------- */
function ruta() {
  const sista = S.niva === 3;
  const st = S.stjarnor[S.niva - 1];
  $('#rutaText').textContent = sista ? FRASER.klar : FRASER.klarniva;
  $('#rutaSiffra').textContent = st + ' av ' + S.upp.length + ' stjärnor';
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaKnapp').setAttribute('aria-label', sista ? 'Spela igen' : 'Nästa nivå');
  $('#rutaKnapp').textContent = sista ? '↻' : '▶';
  $('#ruta').hidden = false;
  $('#rutaKnapp').dataset.nasta = sista ? '1' : String(S.niva + 1);
  tala(sista ? FRASER.klar : FRASER.klarniva);
}

/* ---------- klick ---------- */
$('#atgard').addEventListener('click', (e) => {
  const b = e.target.closest('.atg');
  if (b) svara(b.dataset.atg);
});
$('#nasta').addEventListener('click', nasta);
$('#kolla') && ($('#kolla').hidden = true);
$('#rutaKnapp').addEventListener('click', () => {
  const t = $('#rutaKnapp').dataset.nasta;
  startaNiva(t === '1' ? 1 : Number(t));
  window.skolappar?.event('round_start');
});
$('#nivaKnapp').addEventListener('click', () => {
  const n = S.niva === 3 ? 1 : S.niva + 1;
  startaNiva(n);
});
$('#ljud').addEventListener('click', () => {
  S.ljud = !S.ljud;
  $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
  $('#ljud').setAttribute('aria-pressed', String(S.ljud));
  if (!S.ljud) { window.__rostStopp && window.__rostStopp(); window.skolappar?.event('sound_off'); }
});

/* ---------- start ---------- */
$('#startkotte').innerHTML = kotten('glad');
$('#spela').addEventListener('click', () => {
  tala(FRASER.start);
  startaNiva(1);
  window.skolappar?.event('round_start');
});

/* exponera för test */
window.__smitta = { S, startaNiva, svara, nasta, ritaUppgift, ruta };
})();

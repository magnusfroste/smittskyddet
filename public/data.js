/* data.js – Smittskyddet. Virus, bakterier, infektioner och smittspridning, biologi åk 7–9.
   Verifieras av verify.cjs mot en handskriven faktatabell (oberoende av appens egen logik).

   Ett fall = en situation (ikon + fråga) och tre åtgärdskort, varav ett är rätt.
   Åtgärderna är en fast liten uppsättning så att barnet lär sig vad de betyder. */
(function () {
  'use strict';

  /* ---------- åtgärderna (fasta kort) ---------- */
  const ATGARD = {
    antibiotika: 'Antibiotika',
    vaccin:      'Vaccin',
    vila:        'Vila och vätska',
    tvatta:      'Tvätta händerna',
    hemma:       'Stanna hemma',
    kur:         'Fullfölj hela kuren'
  };

  /* vad åtgärden betyder – visas och läses när kortet trycks i förklaringen */
  const ATGARD_TEXT = {
    antibiotika: 'Antibiotika dödar bakterier.',
    vaccin:      'Vaccin är förebyggande skydd.',
    vila:        'Vila och vätska hjälper kroppen.',
    tvatta:      'Tvätta händerna med tvål och vatten.',
    hemma:       'Stanna hemma så att du inte smittar.',
    kur:         'Fullfölj hela kuren.'
  };

  /* ---------- fallen ----------
     ikon: vilken ritad bild som visas (hals, nasa, sar, hand, mat, spruta)
     fraga: meningen som skrivs OCH läses upp
     ratt: rätt åtgärd   alt: de tre korten i den ordning de visas
     forkl: förklaringen efter rätt svar (skrivs och läses upp) */
  const FALL = [
    /* Nivå 1 – virus eller bakterier? Tydliga fall. */
    { niva:1, ikon:'hals', ratt:'antibiotika', alt:['antibiotika','vila','vaccin'],
      fraga:'Din hals är röd och svullen och det svider när du sväljer. Provet visar streptokocker.',
      forkl:'Streptokocker är bakterier. Antibiotika dödar bakterier – men bara om hela kuren tas ut.' },

    { niva:1, ikon:'nasa', ratt:'vila', alt:['vila','antibiotika','kur'],
      fraga:'Du är snuvig, hostar och nyser. Det är en vanlig förkylning.',
      forkl:'Förkylning orsakas av ett virus. Antibiotika biter inte på virus – vila och vätska hjälper kroppen.' },

    { niva:1, ikon:'hals', ratt:'antibiotika', alt:['antibiotika','hemma','tvatta'],
      fraga:'Örat värker och läkaren ser att det är en bakteriell öroninflammation.',
      forkl:'Bakterier i örat behandlas med antibiotika. Efter ett par dagar brukar det vara bättre.' },

    { niva:1, ikon:'nasa', ratt:'vila', alt:['vila','vaccin','antibiotika'],
      fraga:'Hela familjen har influensa med feber, hosta och värk i kroppen.',
      forkl:'Influensa är ett virus. Kroppen besegrar det med vila och vätska, inte med antibiotika.' },

    { niva:1, ikon:'sar', ratt:'antibiotika', alt:['antibiotika','tvatta','vila'],
      fraga:'Du skar dig på en spik och såret är rött och svullet.',
      forkl:'Ett smutsigt sår kan bli en bakteriell infektion. Rengör såret och sök vård – då behövs ofta antibiotika.' },

    /* Nivå 2 – behandling och antibiotikaresistens. */
    { niva:2, ikon:'hals', ratt:'kur', alt:['kur','vila','hemma'],
      fraga:'Du mår mycket bättre efter tre dagar, men antibiotikakuren är på fem dagar.',
      forkl:'Fullfölj hela kuren! De starkaste bakterierna dör sist, och slutar du för tidigt kan de överleva och bli resistenta.' },

    { niva:2, ikon:'spruta', ratt:'vaccin', alt:['vaccin','antibiotika','vila'],
      fraga:'Du ska resa till ett land där mässling finns.',
      forkl:'Vaccin är förebyggande: det lär immunförsvaret att känna igen viruset innan du möter det. Mässling är ett virus, så antibiotika hjälper inte.' },

    { niva:2, ikon:'sar', ratt:'antibiotika', alt:['antibiotika','vaccin','vila'],
      fraga:'Du blev biten av en hund och såret är djupt.',
      forkl:'Hundbett kan föra bakterier djupt in i såret. Rengör, sök vård och ta antibiotika – och kontrollera stelkrampsskyddet.' },

    { niva:2, ikon:'nasa', ratt:'vila', alt:['vila','antibiotika','tvatta'],
      fraga:'Du är förkyld och tycker att antibiotika borde hjälpa.',
      forkl:'Förkylning är ett virus. Onödig antibiotika hjälper inte – den gör bara att bakterierna lär sig stå emot.' },

    { niva:2, ikon:'spruta', ratt:'vaccin', alt:['vaccin','kur','antibiotika'],
      fraga:'Sköterskan erbjuder vaccin mot HPV när du fyller tolv.',
      forkl:'Vaccinet skyddar mot ett virus som kan ge cancer. Bäst skydd får man innan man har mött viruset.' },

    /* Nivå 3 – smittspridning och förebyggande. */
    { niva:3, ikon:'hand', ratt:'tvatta', alt:['tvatta','hemma','vila'],
      fraga:'Du har varit på toaletten och ska sedan laga mat.',
      forkl:'Händer för smittan vidare. Tvätta händerna med tvål och vatten, särskilt före matlagning.' },

    { niva:3, ikon:'nasa', ratt:'hemma', alt:['hemma','tvatta','vaccin'],
      fraga:'Du har feber och hostar, och skolan börjar om en timme.',
      forkl:'Stanna hemma när du har feber! Då smittar du inte klasskamraterna, och kroppen får vila.' },

    { niva:3, ikon:'hand', ratt:'tvatta', alt:['tvatta','kur','vaccin'],
      fraga:'Du hostade i handen och ska ta i dörrhandtaget.',
      forkl:'Nys och hosta i armvecket, inte i handen. Tvätta händerna efteråt – då stannar smittan.' },

    { niva:3, ikon:'mat', ratt:'hemma', alt:['hemma','tvatta','kur'],
      fraga:'Du har magsjuka och kräktes i natt.',
      forkl:'Magsjuka smittar mycket lätt. Stanna hemma i minst två dagar efter att du blivit frisk.' },

    { niva:3, ikon:'spruta', ratt:'vaccin', alt:['vaccin','antibiotika','hemma'],
      fraga:'Skolan erbjuder vaccin mot influensa till alla som har en sjukdom som gör dem känsliga.',
      forkl:'Influensa är ett virus. Vaccinet är förebyggande och skyddar både dig och dem omkring dig.' }
  ];

  const FRASER = {
    start: 'Smittskyddet. Läs eller lyssna på fallet och tryck på den åtgärd som hjälper. Rätt svar ger en stjärna, fel kostar inget – försök igen.',
    niva: ['Nivå 1. Vad är det för smitta, och vad hjälper?',
           'Nivå 2. Behandling och antibiotikaresistens.',
           'Nivå 3. Så sprids smitta – och så stoppas den.'],
    fel1: 'Nästan. Är det ett virus eller en bakterie? Läs eller lyssna på fallet en gång till.',
    fel2: 'Titta på kortet som pulserar – det är åtgärden som hjälper.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla fall är klara!',
    ratt: 'Rätt!'
  };

  /* sägs när rätt kort pulserar efter två fel: "Vaccin hjälper här." */
  function hjalperText(k) { return ATGARD[k] + ' hjälper här.'; }

  /* varje mening appen kan säga, i den ordning generate.py läser dem */
  function allaMeningar() {
    const ut = [FRASER.start];
    FRASER.niva.forEach((s) => ut.push(s));
    ['fel1', 'fel2', 'klarniva', 'klar'].forEach((k) => ut.push(FRASER[k]));
    Object.keys(ATGARD).forEach((k) => { ut.push(ATGARD[k]); ut.push(hjalperText(k)); });
    Object.keys(ATGARD_TEXT).forEach((k) => ut.push(ATGARD_TEXT[k]));
    FALL.forEach((f) => { ut.push(f.fraga); ut.push(f.forkl); });
    return ut;
  }

  window.SK = {
    ATGARD, ATGARD_TEXT, FALL, FRASER, hjalperText, allaMeningar
  };
})();

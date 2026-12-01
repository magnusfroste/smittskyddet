# Inskick – Smittskyddet

**Titel:** Smittskyddet
**Kort beskrivning:** Virus eller bakterie? Ett fall i taget – tryck på åtgärden som hjälper. Biologi åk 7–9.
**URL:** https://smittskyddet.shipholm.dev/
**Kortbild:** https://smittskyddet.shipholm.dev/kort.png (1200×900, spelmoment: sårfallet i nivå 1)
**Katalograd:** `f43ca294-a351-4135-802b-ac52dda4d04a` (status: pending)
**Kategorier:** STEM · 7–9 · Öva · Alla enheter
**Lgr22:** BI.7-9.2.2 – ”Virus, bakterier, infektioner, smittspridning och antibiotikaresistens. Hur infektionssjukdomar kan förebyggas och behandlas.”
**Bild i katalogen:** `/images/77b2eff9b238f47a6ef74bca8fe98768.png` (200, image/png)

## long_description
Se katalograden (satt via `create_app`). Sammanfattning: ett fall i taget som ritad scen + mening
som skrivs och läses; tre åtgärdskort, ett rätt; tre nivåer (tydliga fall, behandling och resistens,
smittspridning); 15 fall; stjärna för svar på första försöket, fel kostar inget, ledtråd efter ett
fel och pulserande rätt kort efter två.

## Bevis
- `node verify.cjs`: 15 fall mot handskriven facitlista, 3 kort per fall, ett rätt, ingen fråga som
  avslöjar rätt åtgärd (vaccin-fallen undantagna), rösttäckning 56/56, ingen `speechSynthesis`.
- Spelat i webbläsare på driftsatt URL: nivå 1 hela vägen till ”Nivån är klar! 5 av 5 stjärnor”,
  nivå 2 till 4 av 5 (medvetet två fel i första fallet → puls + förklaring, ingen stjärna förlorad),
  nivå 3 till ”Alla fall är klara! 5 av 5 stjärnor”.
- `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
- Minsta tryckyta i spelet 104×150 px (liggande); alla kontroller ≥ 44 px.
- Kottens hörn (80×80 px uppe till vänster) tomt i start, spel och slutruta vid 1024×768, 768×1024 och 390×844.
- `check_app`: 18 kontroller, 0 fel, 0 varningar.

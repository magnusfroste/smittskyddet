# KONCEPT – Smittskyddet

## Mål (en sak per app)
Träna skillnaden mellan virus och bakterier och varför den avgör vad som hjälper:
antibiotika dödar bakterier men biter inte på virus, en avbruten antibiotikakur kan ge resistens,
och smitta stoppas med vaccin, handtvätt och genom att stanna hemma.

## Målgrupp och årskurs
Biologi åk 7–9 (13–15 år). Även användbar i åk 6 som repetition.

## Kärnmekanik (touch först)
Ett fall i taget: en ritad scen (hals, ansikte, sår, hand, tallrik, spruta) och en mening som
både skrivs och läses upp. Under scenen tre åtgärdskort – tryck på det som hjälper. Rätt kort blir
grönt, stjärnan räknas upp och en förklaring skrivs och läses. Fel kostar inget: första felet ger
en riktad ledtråd ("Är det ett virus eller en bakterie?"), andra felet lyser rätt kort med puls och
säger åtgärdens namn ("Antibiotika hjälper här."). Inget drag, ingen tid, inga liv.

## 5-minuterssession
Tre nivåer × fem fall = 15 fall. Nivå 1: tydliga fall (streptokocker, förkylning, öroninflammation,
influensa, smutsigt sår). Nivå 2: behandling och resistens (fullfölj kuren, vaccin mot mässling och
HPV, hundbett, onödig antibiotika). Nivå 3: smittspridning (toalett → matlagning, feber → stanna
hemma, hosta i handen, magsjuka, influensavaccin). En nivå tar ungefär 1,5–2 minuter.

## Belöning barnet kan berätta om
En stjärna per fall som klarats på första försöket, "Nivån är klar!" och till slut "Alla fall är
klara!" med antalet stjärnor – något att visa en vuxen.

## Vad barnet lär
- virus och bakterier är olika slags smitta, och det avgör behandlingen
- antibiotika verkar bara på bakterier; resistens uppstår när kuren inte fullföljs eller används i onödan
- vaccin är förebyggande skydd; handtvätt och att stanna hemma stoppar smittspridning

## Lgr22 (ordagrant ur Skolverket)
Biologi åk 7–9, **BI.7-9.2.2**: "Virus, bakterier, infektioner, smittspridning och
antibiotikaresistens. Hur infektionssjukdomar kan förebyggas och behandlas."

## Varför det funkar på iPad
Allt ritas i kod (SVG), inga bildfiler och ingen CDN. Tryckytorna är 150–162 × 104 px i liggande
läge och en rad per åtgärd i stående. Allt ryms utan sidscroll i 1024×768, 768×1024, 390×844 och
1440×900. Frågan skrivs ut och läses upp – appen fungerar med ljudet avstängt, vilket är det
vanliga i klassrummet. Kotten (samma figur som i familjen) hejar och firar, och Kottens hörn
(80×80 px uppe till vänster) är tomt i start, spel och slutruta.

## Kritik och go/no-go (utförd av byggagenten, ingen extern delegat tillgänglig i körningen)
(a) **Skulle ett barn frivilligt spela 5 minuter?** Ja – ett fall tar ~15 sekunder, stjärnan är
omedelbar och fel är gratis. Mekaniken är tryck-på-rätt-åtgärd, samma enkla handling hela tiden.
(b) **Träffar det ett verkligt kunskapskrav?** Ja, BI.7-9.2.2 ordagrant, och punkten om
antibiotikaresistens är den mest förhörda i området.
(c) **Teknisk risk?** Låg: ren SVG, ingen canvas-timing, inga fysikberäkningar. Risk: att
"Vaccin" syns i frågan i två nivå-2/3-fall (sköterskan erbjuder vaccinet) – avsiktligt, kontrollerat
i verify.cjs som undantar just vaccin-fallen.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar (inga drag, inga dubbla tryck). Tryckyta ≥ 44 px.
2. Allt ryms på skärmen: `scrollHeight - innerHeight = 0` och `scrollWidth - innerWidth = 0`
   i 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text på barnets nivå, å ä ö, frågan alltid även som text (muted klassrum).
4. Återkoppling + nytt försök: fel kostar ingen stjärna, ledtråd efter ett fel, rätt kort pulserar
   efter två.
5. Ingen inloggning, ingen reklam, inga länkar ut, ingen tredjeparts-CDN.
6. Korrekt fakta: varje fall prövas mot en handskriven facitlista i `verify.cjs`, oberoende av appens data.
7. Rösten: 56 meningar, var och en med egen mp3 (sv-SE-Sofie). `speechSynthesis` får inte finnas i koden.

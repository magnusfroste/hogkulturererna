# Högkulturerna – koncept och testplan

App: https://hogkulturererna.shipholm.dev · historia åk 7–9 · HI.7-9.1.1

## Mål (en sak per app)
Framväxten av högkulturer i olika delar av världen och antikens betydelse för vår egen tid –
femten uppgifter i femton scener ritade i kod: Egypten (pyramiderna vid Giza, Nilen),
Mesopotamien (kilskrift, Eufrat och Tigris), Indusdalen (Mohenjo-daro), Kina (Qin Shi
Huangdi, Handynastins papper), Grekland (demokratin, Olympia 776 f.Kr. → 1896) och antikens
arv (julianska kalendern, romersk rätt, Akropolis).

## Kärnmekanik
Ett föremål eller en scen ritas i kod, frågan står skriven och läses upp, eleven trycker på
rätt av tre kort. Stjärna bara på rundan som klaras utan fel; fel kostar inget – första felet
ger en ledtråd, efter två försök lyser rätt kort och pulserar.

## Session och belöning
Tre nivåer × 5 uppgifter, 15 stjärnor. 5-minuterssession = en nivå; belöningen barnet kan
berätta om: "Jag klarade Egypten, Mesopotamien och Grekland med 15 stjärnor."

## Lgr22 (Skolverkets syllabus-API, hämtat 2026-11-23)
- HI.7-9.1.1: "Framväxten av högkulturer i olika delar av världen, till exempel i Afrika,
  Amerika och Asien. Antiken, dess utmärkande drag som epok och dess betydelse för vår egen tid."

## Testplan (mätbart)
1. Spelbart med bara fingrar: hela rundan 15/15 med Input.dispatchTouchEvent (touchStart med
   force 1 och radie 4, touchEnd som upprepar punkten med force 0).
2. Allt ryms på skärmen: scrollWidth-innerWidth = 0 och scrollHeight-innerHeight = 0 i
   1024×768, 768×1024, 390×844 och 1440×900.
3. Ljud: alla repliker som appen faktiskt säger finns som mp3 (54 filer via rader.py);
   ingen speechSynthesis i koden; mutad väg ger 0 nya mp3-anrop och texten står kvar.
4. Felväg: fel 1 = ledtråd utan stjärnförlust, fel 2 = rätt kort lyser och pulserar.
5. Kottens hörn 80×80 px tomt på start, i spel och i slutrutan (1024×768, 768×1024, 390×844).
6. Kortbild 1200×900 (4:3) tagna i spelningsläget, inget pålagt.
7. node verify.cjs: 15 uppgifter, 54 röster, faktanycklar, Lgr22-citat verbatim – 0 fel.
8. Faktan: källor är Nationalencyklopedins artiklar om de fem kulturerna och antikens arv
   (pyramiderna i Giza, kilskriften, Mohenjo-daro, Qin Shi Huangdi, papperet, demokratin,
   de olympiska spelen, den julianska kalendern, romersk rätt). Källan anges på startskärmen.

## Validering
Konceptet togs från backloggens öppna cell (HI.7-9.1.x, högkulturer) och byggdes direkt
enligt planen ovan; backlogsraden är källan till både mekanik och kunskapskrav.

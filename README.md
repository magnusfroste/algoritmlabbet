# Algoritmlabbet

Programmering och algoritmer för åk 7–9 (matematik och teknik). Ren HTML, CSS och JavaScript utan
byggsteg, utan paket och utan konto. Byggd på Skolappars startmall med stationer (`core.js` är mallens motor).

## Stationerna
1. **Följ koden** – förutsäg vad ett program gör (sekvens, variabler, om/annars, loopar, funktioner) och
   stega sedan igenom det rad för rad med variablerna och utskriften synliga.
2. **Robotbanan** – bygg ett program med block (gå fram, sväng vänster/höger, upprepa) som tar roboten till
   flaggan. Kör, se var den krockar, rätta. Banorna slumpas och blir längre.
3. **Trafikljuset** – fyll i luckan i ett styrprogram för ett trafikljus med sensorer (knapp, bilräknare,
   klocka) och kör det. Tidslinjen visar resultatet och varnar för farliga lägen.
4. **Hitta buggen** – programmet skriver fel. Tryck på raden med felet och välj rättningen.
5. **Sortera** – var bubbelsorteringen för hand och räkna jämförelserna, och se sedan bubbelsortering och
   merge sort tävla på 10, 30 och 100 tal.
6. **Slutquiz** – åtta blandade frågor med förklaring.

## Läroplanen (Lgr22)
- **MA.7-9.2.5** – Programmering i visuell och textbaserad programmeringsmiljö. Hur algoritmer skapas, testas och förbättras vid programmering.
- **MA.7-9.2.2** – Variablers användning i algebraiska uttryck, formler, ekvationer och funktioner.
- **TK.7-9.2.2** – Tekniska lösningar för styrning och reglering med hjälp av elektronik och olika typer av sensorer. Hur tekniska lösningar som utnyttjar elektronik kan programmeras. Begrepp som används i samband med detta.

Id:na finns också i `curriculum.json`.

## Filerna
- `lang.js` – en liten tolk för appens svenska pseudokod: kör programmet och sparar varje steg (rad, variabler, utskrift, tid).
- `app.js` – innehållet och stationerna. `core.js` – startmallens motor (stjärnor, ljud, quiz, resultat).
- `index.html`, `style.css`, `icon.svg`, `manifest.webmanifest`.

Kodsnutten `kotten.js` rapporterar `round_start`, `level`, `hint`, `round_done` och `sound_off`. Inget annat
lämnar enheten; stjärnorna sparas i `localStorage`.

# BEE Study Planner

Een browserapplicatie om studieactiviteiten te plannen, aan te passen, af te ronden en terug te vinden. De gegevens worden bewaard in de browser met `localStorage`. De applicatie is gemaakt met TypeScript, zonder framework.

Alle gegevens in deze applicatie zijn fictief.

## Vereisten

- Node.js 22 LTS of 24 LTS (met npm)
- Een moderne browser, zoals Chrome of Edge
- Git

## Installatie

Clone de repository en installeer de pakketten:

```
git clone https://github.com/christy-bee/typescript-study-planner-V2026.git
cd typescript-study-planner-V2026
npm ci
```

`npm ci` installeert precies de versies uit `package-lock.json`.

## Gebruik

| Opdracht | Wat het doet |
|---|---|
| `npm run check` | Controleert de types, zonder bestanden te maken |
| `npm run build` | Zet de TypeScript in `src` om naar JavaScript in `dist` |
| `npm start` | Bouwt de app en start een lokale server |
| `npm test` | Bouwt de app en voert de automatische tests uit |

Open na `npm start` in je browser: **http://127.0.0.1:8080/web/**

Stop de server met **Ctrl+C** in de terminal.

## Functies

- Activiteit toevoegen, met titel, categorie, duur, prioriteit, status en een optionele notitie
- Alle activiteiten tonen in een tabel
- Activiteit zoeken op ID
- Activiteit wijzigen (knop **Wijzig**) en verwijderen (knop **Verwijder**)
- Status direct wijzigen in de tabel
- Filteren op status en op categorie
- Sorteren op duur (kort eerst) of op prioriteit (hoog eerst)
- Overzicht met het aantal activiteiten per status en het totaal aantal geplande minuten
- Gegevens blijven bewaard na het vernieuwen van de pagina
- Foute invoer wordt geweigerd met een duidelijke melding
- Beschadigde opslag wordt herkend en niet overschreven

## Ontwerp

### Gegevens per activiteit

| Eigenschap | Type | Regel |
|---|---|---|
| `id` | number | Uniek binnen de lijst, wordt automatisch gemaakt |
| `titel` | string | Verplicht, mag niet leeg zijn |
| `categorie` | string | Verplicht, bijvoorbeeld web, programmeren of testen |
| `duur` | number | Positief geheel aantal minuten |
| `prioriteit` | `"laag" \| "normaal" \| "hoog"` | Union type |
| `status` | `"gepland" \| "bezig" \| "afgerond"` | Union type |
| `notitie` | string (optioneel) | Mag ontbreken |

### Bestanden

| Bestand | Taak |
|---|---|
| `src/model.ts` | Types: `Activiteit`, `Status`, `Prioriteit` |
| `src/service.ts` | Gegevenslogica: toevoegen, wijzigen, verwijderen, zoeken, filteren, sorteren, overzicht |
| `src/opslag.ts` | Opslag in `localStorage` en controle van ingelezen gegevens |
| `src/main.ts` | Gebruikersinterface: formulier, tabel en knoppen |
| `src/service.test.ts` | Automatische tests |
| `web/index.html` | De HTML-pagina |
| `web/style.css` | De opmaak |

De gegevenslogica, de opslag en de interface staan los van elkaar. Daardoor kun je de service testen zonder browser.

### Belangrijke functies

| Functie | Parameters | Resultaat |
|---|---|---|
| `voegToe` | lijst, nieuwe activiteit | nieuwe lijst |
| `wijzig` | lijst, id, wijziging | nieuwe lijst |
| `verwijder` | lijst, id | nieuwe lijst |
| `zoekOpId<T>` | lijst, id | item of `undefined` (eigen generic) |
| `filterOpStatus` | lijst, status | gefilterde lijst |
| `filterOpCategorie` | lijst, categorie | gefilterde lijst |
| `sorteerOpDuur` / `sorteerOpPrioriteit` | lijst | gesorteerde kopie |
| `maakOverzicht` | lijst | aantal per status en totaal aantal minuten |
| `leesActiviteiten` | opgeslagen tekst | gecontroleerde lijst, of een fout |

De functies veranderen de oorspronkelijke lijst niet. Ze geven altijd een nieuwe lijst terug.

### Foutmeldingen

| Situatie | Melding |
|---|---|
| Lege titel | Titel is verplicht |
| Lege categorie | Categorie is verplicht |
| Lege of ongeldige duur | Duur moet een positief geheel aantal minuten zijn |
| Onbekend ID bij zoeken | Geen activiteit met dit ID gevonden |
| Ongeldig ID | Gebruik een positief geheel ID |
| Beschadigde opslag | Opslag is beschadigd of niet beschikbaar. Er wordt niets overschreven. |

## Testen

```
npm test
```

Er zijn 8 automatische tests: geldig toevoegen, lege titel, ongeldige duur, wijzigen, onbekend ID, verwijderen, filteren/sorteren/overzicht en opslagvalidatie.

De handmatige tests staan in [TESTPLAN.md](TESTPLAN.md).

## Opgeslagen demogegevens wissen

De gegevens staan in de browser onder de sleutel `bee-study-planner-v1`.

1. Open de app en druk op **F12**.
2. Kies **Application** (in sommige browsers **Storage**) en dan **Local Storage → http://127.0.0.1:8080**.
3. Klik met de rechtermuisknop op `bee-study-planner-v1` en kies **Delete**.
4. Vernieuw de pagina.

Of typ in het tabblad **Console**:

```
localStorage.removeItem("bee-study-planner-v1")
```

## Bekende beperkingen

- De gegevens staan alleen in deze ene browser. Een andere browser of computer ziet ze niet.
- Is de opslag beschadigd, dan kun je niets toevoegen totdat je de opslag wist of herstelt.
- ID's van verwijderde activiteiten kunnen later opnieuw worden gebruikt.

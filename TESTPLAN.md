# Testplan BEE Study Planner

Getest op: 13-12-2026
Omgeving: Chrome, lokale server via `npm start`, http://127.0.0.1:8080/web/
Startsituatie: lege opslag

## Functionele controles

| Nr | Test | Invoer | Verwachte uitvoer | Echte uitvoer | Resultaat |
|---|---|---|---|---|---|
| F1 | Activiteit maken | Titel: TypeScript oefenen, categorie: programmeren, duur: 45, prioriteit: hoog, status: gepland | Melding "Activiteit toegevoegd". Activiteit met ID 1 en alle ingevulde eigenschappen staat in de tabel | "Activiteit toegevoegd". ID 1, TypeScript oefenen, programmeren, 45 min, hoog, gepland | Geslaagd |
| F2a | Tweede activiteit toevoegen | Titel: CSS flexbox, categorie: web, duur: 20, prioriteit: laag, status: bezig | Activiteit met ID 2 staat in de tabel | "Activiteit toegevoegd". ID 2 staat in de tabel | Geslaagd |
| F2b | Eerste activiteit zoeken op ID | Zoeken op ID: 1 | Gegevens van activiteit 1 | "#1: TypeScript oefenen (programmeren, 45 min, hoog, gepland)" | Geslaagd |
| F2c | Eerste activiteit wijzigen | Wijzig bij ID 1: titel TypeScript herhalen, duur 60, status bezig | Activiteit 1 is aangepast. Activiteit 2 is niet veranderd | "Activiteit gewijzigd". ID 1: TypeScript herhalen, 60 min, bezig. ID 2 is gelijk gebleven | Geslaagd |
| F3a | Activiteit verwijderen | Verwijder bij ID 1 | Activiteit 1 is uit de tabel | "Activiteit verwijderd". ID 1 staat niet meer in de tabel | Geslaagd |
| F3b | Oud ID zoeken | Zoeken op ID: 1 | Duidelijke melding | "Geen activiteit met dit ID gevonden" | Geslaagd |
| F4a | Filter op status | Status: gepland / bezig / afgerond (met 4 activiteiten) | Alleen activiteiten met die status | gepland: ID 4. bezig: ID 1 en 2. afgerond: ID 3 | Geslaagd |
| F4b | Filter op categorie | Categorie: web / testen / programmeren | Alleen activiteiten met die categorie | web: ID 2 en 4. testen: ID 3. programmeren: ID 1 | Geslaagd |
| F4c | Sorteren op duur | Sorteren: duur (kort eerst) | Volgorde 15, 20, 30, 60 minuten | ID 4 (15), ID 2 (20), ID 3 (30), ID 1 (60) | Geslaagd |
| F5 | Telling en som controleren | 4 activiteiten: 60 min bezig, 20 min bezig, 30 min afgerond, 15 min gepland | Gepland 1, bezig 2, afgerond 1, totaal 60 + 20 + 30 + 15 = 125 minuten | "Gepland: 1, Bezig: 2, Afgerond: 1, Totaal: 125 minuten" | Geslaagd |
| F6 | Gegevens blijven bewaard | Pagina vernieuwen (Ctrl+R) | Alle 4 activiteiten en wijzigingen komen terug | 4 activiteiten, zelfde overzicht (125 minuten) | Geslaagd |

## Grenzen en fouten

| Nr | Test | Invoer | Verwachte uitvoer | Echte uitvoer | Resultaat |
|---|---|---|---|---|---|
| G1a | Lege titel | Titel leeg | Geweigerd, niets opgeslagen | "Titel is verplicht" | Geslaagd |
| G1b | Titel met alleen spaties | Titel "   " | Geweigerd, niets opgeslagen | "Titel is verplicht" | Geslaagd |
| G1c | Lege duur | Duur leeg | Geweigerd, niets opgeslagen | "Duur moet een positief geheel aantal minuten zijn" | Geslaagd |
| G1d | Duur abc | Duur "abc" | Geweigerd, niets opgeslagen | "Duur moet een positief geheel aantal minuten zijn" | Geslaagd |
| G1e | Duur -1 | Duur "-1" | Geweigerd, niets opgeslagen | "Duur moet een positief geheel aantal minuten zijn" | Geslaagd |
| G1f | Duur 0 | Duur "0" | Geweigerd, niets opgeslagen | "Duur moet een positief geheel aantal minuten zijn" | Geslaagd |
| G1g | Duur 2.5 | Duur "2.5" | Geweigerd, niets opgeslagen | "Duur moet een positief geheel aantal minuten zijn" | Geslaagd |
| G1h | Opslag na G1a t/m G1g | Opslag bekijken | Opslag is niet veranderd | Opslag is gelijk aan vóór de tests | Geslaagd |
| G2a | Niet-bestaand ID | Zoeken op ID: 99 | Melding, geen wijziging | "Geen activiteit met dit ID gevonden" | Geslaagd |
| G2b | Ongeldig ID | Zoeken op ID: abc en 0 | Melding, geen wijziging | "Gebruik een positief geheel ID" | Geslaagd |
| G2c | Ongeldige status en prioriteit | In de opslag prioriteit "spoed" en status "klaar" zetten, dan vernieuwen | Gegevens worden geweigerd en niet overschreven | "Opslag is beschadigd of niet beschikbaar. Er wordt niets overschreven." Knop Toevoegen is uitgeschakeld | Geslaagd |
| G3a | Lege lijst | Lege opslag, pagina openen | Duidelijke melding, overzicht op 0 | "Nog geen activiteiten." en "Totaal: 0 minuten" | Geslaagd |
| G3b | Filter zonder resultaten | Categorie: bestaatniet | Duidelijke melding | "Geen activiteiten gevonden met dit filter." | Geslaagd |
| G4a | Kapotte JSON | Back-up gemaakt. Opslag aangepast naar `{kapot`, dan vernieuwen | Foutmelding. Opslag wordt niet overschreven | Foutmelding getoond. Opslag bevat nog steeds `{kapot` | Geslaagd |
| G4b | Geldige JSON met verkeerd type | Opslag aangepast naar `{"titel":"geen lijst"}`, dan vernieuwen | Foutmelding. Opslag wordt niet overschreven | Foutmelding getoond. Opslag is niet veranderd | Geslaagd |
| G4c | Back-up herstellen | Back-up teruggezet, dan vernieuwen | Gegevens zijn terug | 3 activiteiten, 65 minuten | Geslaagd |

## Automatische tests

Uitgevoerd met `npm test`.

| Test | Resultaat |
|---|---|
| geldige activiteit toevoegen | Geslaagd |
| lege titel en alleen spaties worden geweigerd | Geslaagd |
| ongeldige duur wordt geweigerd | Geslaagd |
| wijzigen laat andere activiteiten gelijk | Geslaagd |
| onbekend ID geeft een fout en verandert niets | Geslaagd |
| verwijderen | Geslaagd |
| filteren, sorteren en overzicht | Geslaagd |
| opslag wordt gecontroleerd | Geslaagd |

Totaal: 8 tests, 8 geslaagd, 0 mislukt.

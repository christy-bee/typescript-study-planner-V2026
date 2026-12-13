import type { Activiteit, Status, Prioriteit } from "./model.js";
import { STATUSSEN, PRIORITEITEN } from "./model.js";
import {
 voegToe, wijzig, verwijder, zoekOpId, leesDuur,
 filterOpStatus, filterOpCategorie, sorteerOpDuur, sorteerOpPrioriteit, maakOverzicht
} from "./service.js";
import { laadActiviteiten, bewaarActiviteiten } from "./opslag.js";

// Zoekt een element en controleert het type
function element<T extends HTMLElement>(id: string, soort: new () => T): T {
 const el = document.getElementById(id);
 if (!(el instanceof soort)) throw new Error(`HTML-element #${id} ontbreekt`);
 return el;
}

const formulier = element("formulier", HTMLFormElement);
const bewerkId = element("bewerk-id", HTMLInputElement);
const titel = element("titel", HTMLInputElement);
const categorie = element("categorie", HTMLInputElement);
const duur = element("duur", HTMLInputElement);
const prioriteit = element("prioriteit", HTMLSelectElement);
const status = element("status", HTMLSelectElement);
const notitie = element("notitie", HTMLInputElement);
const opslaanKnop = element("opslaan", HTMLButtonElement);
const annuleerKnop = element("annuleer", HTMLButtonElement);
const melding = element("melding", HTMLParagraphElement);
const filterStatus = element("filter-status", HTMLSelectElement);
const filterCategorie = element("filter-categorie", HTMLInputElement);
const sorteer = element("sorteer", HTMLSelectElement);
const zoekId = element("zoek-id", HTMLInputElement);
const zoekKnop = element("zoek-knop", HTMLButtonElement);
const zoekResultaat = element("zoek-resultaat", HTMLParagraphElement);
const tabel = element("lijst", HTMLTableSectionElement);
const overzicht = element("overzicht", HTMLParagraphElement);

let activiteiten: Activiteit[] = [];
let beschikbaar = true;

try {
 activiteiten = laadActiviteiten();
} catch {
 beschikbaar = false;
 opslaanKnop.disabled = true;
 toonMelding("Opslag is beschadigd of niet beschikbaar. Er wordt niets overschreven.", true);
}

function toonMelding(tekst: string, fout = false): void {
 melding.textContent = tekst;
 melding.className = fout ? "fout" : "ok";
}

function leesStatus(tekst: string): Status {
 const s = STATUSSEN.find(x => x === tekst);
 if (!s) throw new Error("Kies een geldige status");
 return s;
}

function leesPrioriteit(tekst: string): Prioriteit {
 const p = PRIORITEITEN.find(x => x === tekst);
 if (!p) throw new Error("Kies een geldige prioriteit");
 return p;
}

function leesId(tekst: string): number {
 const id = Number(tekst.trim());
 if (!tekst.trim() || !Number.isSafeInteger(id) || id <= 0) {
  throw new Error("Gebruik een positief geheel ID");
 }
 return id;
}

function opslaan(nieuw: Activiteit[], tekst: string): void {
 if (!beschikbaar) throw new Error("Opslag niet beschikbaar");
 bewaarActiviteiten(nieuw);
 activiteiten = nieuw;
 toonMelding(tekst);
 render();
}

function zichtbareLijst(): Activiteit[] {
 let lijst = activiteiten;
 if (filterStatus.value) lijst = filterOpStatus(lijst, leesStatus(filterStatus.value));
 if (filterCategorie.value.trim()) lijst = filterOpCategorie(lijst, filterCategorie.value);
 if (sorteer.value === "duur") lijst = sorteerOpDuur(lijst);
 if (sorteer.value === "prioriteit") lijst = sorteerOpPrioriteit(lijst);
 return lijst;
}

function cel(rij: HTMLTableRowElement, tekst: string): void {
 const td = document.createElement("td");
 td.textContent = tekst;
 rij.append(td);
}

function render(): void {
 tabel.replaceChildren();
 const lijst = zichtbareLijst();
 if (lijst.length === 0) {
  const rij = document.createElement("tr");
  const td = document.createElement("td");
  td.colSpan = 8;
  td.textContent = activiteiten.length === 0 ? "Nog geen activiteiten." : "Geen activiteiten gevonden met dit filter.";
  rij.append(td);
  tabel.append(rij);
 }
 for (const a of lijst) {
  const rij = document.createElement("tr");
  cel(rij, String(a.id));
  cel(rij, a.titel);
  cel(rij, a.categorie);
  cel(rij, `${a.duur} min`);
  cel(rij, a.prioriteit);

  const statusCel = document.createElement("td");
  const keuze = document.createElement("select");
  for (const s of STATUSSEN) keuze.add(new Option(s, s, false, s === a.status));
  keuze.setAttribute("aria-label", `Status van ${a.titel}`);
  keuze.addEventListener("change", () => {
   try {
    opslaan(wijzig(activiteiten, a.id, { status: leesStatus(keuze.value) }), "Status gewijzigd");
   } catch (fout: unknown) {
    toonMelding(fout instanceof Error ? fout.message : "Fout", true);
   }
  });
  statusCel.append(keuze);
  rij.append(statusCel);

  cel(rij, a.notitie ?? "");

  const knoppen = document.createElement("td");
  const bewerk = document.createElement("button");
  bewerk.type = "button";
  bewerk.textContent = "Wijzig";
  bewerk.addEventListener("click", () => startBewerken(a));
  const weg = document.createElement("button");
  weg.type = "button";
  weg.textContent = "Verwijder";
  weg.addEventListener("click", () => {
   try {
    opslaan(verwijder(activiteiten, a.id), "Activiteit verwijderd");
   } catch (fout: unknown) {
    toonMelding(fout instanceof Error ? fout.message : "Fout", true);
   }
  });
  knoppen.append(bewerk, " ", weg);
  rij.append(knoppen);
  tabel.append(rij);
 }

 const o = maakOverzicht(activiteiten);
 overzicht.textContent =
  `Gepland: ${o.perStatus.gepland} | Bezig: ${o.perStatus.bezig} | ` +
  `Afgerond: ${o.perStatus.afgerond} | Totaal: ${o.totaalMinuten} minuten`;
}

function startBewerken(a: Activiteit): void {
 bewerkId.value = String(a.id);
 titel.value = a.titel;
 categorie.value = a.categorie;
 duur.value = String(a.duur);
 prioriteit.value = a.prioriteit;
 status.value = a.status;
 notitie.value = a.notitie ?? "";
 opslaanKnop.textContent = "Wijziging opslaan";
 annuleerKnop.hidden = false;
 titel.focus();
}

function leegFormulier(): void {
 formulier.reset();
 bewerkId.value = "";
 opslaanKnop.textContent = "Toevoegen";
 annuleerKnop.hidden = true;
}

formulier.addEventListener("submit", event => {
 event.preventDefault();
 try {
  const gegevens = {
   titel: titel.value,
   categorie: categorie.value,
   duur: leesDuur(duur.value),
   prioriteit: leesPrioriteit(prioriteit.value),
   status: leesStatus(status.value),
   notitie: notitie.value
  };
  if (bewerkId.value) {
   opslaan(wijzig(activiteiten, leesId(bewerkId.value), gegevens), "Activiteit gewijzigd");
  } else {
   opslaan(voegToe(activiteiten, gegevens), "Activiteit toegevoegd");
  }
  leegFormulier();
 } catch (fout: unknown) {
  toonMelding(fout instanceof Error ? fout.message : "Fout", true);
 }
});

annuleerKnop.addEventListener("click", () => {
 leegFormulier();
 toonMelding("");
});

zoekKnop.addEventListener("click", () => {
 try {
  const a = zoekOpId(activiteiten, leesId(zoekId.value));
  zoekResultaat.textContent = a
   ? `#${a.id}: ${a.titel} (${a.categorie}, ${a.duur} min, ${a.prioriteit}, ${a.status})`
   : "Geen activiteit met dit ID gevonden";
 } catch (fout: unknown) {
  zoekResultaat.textContent = fout instanceof Error ? fout.message : "Fout";
 }
});

for (const el of [filterStatus, sorteer]) el.addEventListener("change", render);
filterCategorie.addEventListener("input", render);

render();

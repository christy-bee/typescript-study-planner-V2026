import type { Activiteit } from "./model.js";
import { STATUSSEN, PRIORITEITEN } from "./model.js";

const sleutel = "bee-study-planner-v1";

function isActiviteit(x: unknown): x is Activiteit {
 return typeof x === "object" && x !== null &&
  "id" in x && typeof x.id === "number" &&
  Number.isSafeInteger(x.id) && x.id > 0 &&
  "titel" in x && typeof x.titel === "string" && x.titel.trim().length > 0 &&
  "categorie" in x && typeof x.categorie === "string" && x.categorie.trim().length > 0 &&
  "duur" in x && typeof x.duur === "number" && Number.isInteger(x.duur) && x.duur > 0 &&
  "prioriteit" in x && PRIORITEITEN.some(p => p === x.prioriteit) &&
  "status" in x && STATUSSEN.some(s => s === x.status) &&
  (!("notitie" in x) || typeof x.notitie === "string");
}

// Leest opgeslagen tekst en controleert alles. Los van localStorage, zodat je het kunt testen.
export function leesActiviteiten(tekst: string | null): Activiteit[] {
 if (tekst === null) return [];
 const data: unknown = JSON.parse(tekst);
 if (!Array.isArray(data) || !data.every(isActiviteit)) {
  throw new Error("Ongeldige opslag");
 }
 if (new Set(data.map(a => a.id)).size !== data.length) {
  throw new Error("Dubbele ID's in opslag");
 }
 return data;
}

export function laadActiviteiten(): Activiteit[] {
 return leesActiviteiten(localStorage.getItem(sleutel));
}

export function bewaarActiviteiten(lijst: Activiteit[]): void {
 localStorage.setItem(sleutel, JSON.stringify(lijst));
}

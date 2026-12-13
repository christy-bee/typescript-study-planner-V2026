import type { Activiteit, NieuweActiviteit, Wijziging, Status, Prioriteit } from "./model.js";
import { STATUSSEN } from "./model.js";

// Zet tekst uit een invoerveld om naar minuten (positief geheel getal)
export function leesDuur(tekst: string): number {
 const schoon = tekst.trim();
 const duur = Number(schoon);
 if (!schoon || !Number.isInteger(duur) || duur <= 0) {
  throw new Error("Duur moet een positief geheel aantal minuten zijn");
 }
 return duur;
}

// Eigen generic: zoekt een item op id in elke lijst met een id
export function zoekOpId<T extends { id: number }>(lijst: T[], id: number): T | undefined {
 return lijst.find(item => item.id === id);
}

function controleer(a: NieuweActiviteit): NieuweActiviteit {
 const titel = a.titel.trim();
 const categorie = a.categorie.trim().toLowerCase();
 if (!titel) throw new Error("Titel is verplicht");
 if (!categorie) throw new Error("Categorie is verplicht");
 if (!Number.isInteger(a.duur) || a.duur <= 0) {
  throw new Error("Duur moet een positief geheel aantal minuten zijn");
 }
 const notitie = a.notitie?.trim();
 const schoon: NieuweActiviteit = { ...a, titel, categorie };
 if (notitie) schoon.notitie = notitie;
 else delete schoon.notitie;
 return schoon;
}

export function voegToe(lijst: Activiteit[], nieuw: NieuweActiviteit): Activiteit[] {
 const schoon = controleer(nieuw);
 const id = lijst.reduce((max, a) => Math.max(max, a.id), 0) + 1;
 return [...lijst, { ...schoon, id }];
}

export function wijzig(lijst: Activiteit[], id: number, wijziging: Wijziging): Activiteit[] {
 const oud = zoekOpId(lijst, id);
 if (!oud) throw new Error("Activiteit niet gevonden");
 const { id: _, ...rest } = oud;
 const nieuw = controleer({ ...rest, ...wijziging });
 return lijst.map(a => a.id === id ? { ...nieuw, id } : a);
}

export function wijzigStatus(lijst: Activiteit[], id: number, status: Status): Activiteit[] {
 return wijzig(lijst, id, { status });
}

export function verwijder(lijst: Activiteit[], id: number): Activiteit[] {
 if (!zoekOpId(lijst, id)) throw new Error("Activiteit niet gevonden");
 return lijst.filter(a => a.id !== id);
}

export function filterOpStatus(lijst: Activiteit[], status: Status): Activiteit[] {
 return lijst.filter(a => a.status === status);
}

export function filterOpCategorie(lijst: Activiteit[], categorie: string): Activiteit[] {
 const zoek = categorie.trim().toLowerCase();
 return lijst.filter(a => a.categorie === zoek);
}

export function sorteerOpDuur(lijst: Activiteit[]): Activiteit[] {
 return [...lijst].sort((a, b) => a.duur - b.duur);
}

const gewicht: Record<Prioriteit, number> = { hoog: 0, normaal: 1, laag: 2 };

export function sorteerOpPrioriteit(lijst: Activiteit[]): Activiteit[] {
 return [...lijst].sort((a, b) => gewicht[a.prioriteit] - gewicht[b.prioriteit]);
}

export interface Overzicht {
 perStatus: Record<Status, number>;
 totaalMinuten: number;
}

export function maakOverzicht(lijst: Activiteit[]): Overzicht {
 const perStatus: Record<Status, number> = { gepland: 0, bezig: 0, afgerond: 0 };
 for (const s of STATUSSEN) perStatus[s] = filterOpStatus(lijst, s).length;
 const totaalMinuten = lijst.reduce((som, a) => som + a.duur, 0);
 return { perStatus, totaalMinuten };
}

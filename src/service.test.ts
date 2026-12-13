import test from "node:test";
import assert from "node:assert/strict";
import type { NieuweActiviteit } from "./model.js";
import {
 voegToe, wijzig, wijzigStatus, verwijder, leesDuur, zoekOpId,
 filterOpStatus, filterOpCategorie, sorteerOpDuur, maakOverzicht
} from "./service.js";
import { leesActiviteiten } from "./opslag.js";

const voorbeeld: NieuweActiviteit = {
 titel: "TypeScript oefenen", categorie: "programmeren",
 duur: 45, prioriteit: "hoog", status: "gepland"
};

test("geldige activiteit toevoegen", () => {
 const lijst = voegToe([], voorbeeld);
 assert.equal(lijst.length, 1);
 assert.equal(lijst[0]?.id, 1);
 assert.equal(lijst[0]?.titel, "TypeScript oefenen");
 assert.equal(lijst[0]?.duur, 45);
 assert.equal(lijst[0]?.prioriteit, "hoog");
 assert.equal(lijst[0]?.status, "gepland");
});

test("lege titel en alleen spaties worden geweigerd", () => {
 assert.throws(() => voegToe([], { ...voorbeeld, titel: "" }));
 assert.throws(() => voegToe([], { ...voorbeeld, titel: "   " }));
});

test("ongeldige duur wordt geweigerd", () => {
 for (const tekst of ["", "abc", "-1", "0", "2.5"]) {
  assert.throws(() => leesDuur(tekst), `"${tekst}" zou ongeldig moeten zijn`);
 }
 assert.equal(leesDuur(" 45 "), 45);
 assert.throws(() => voegToe([], { ...voorbeeld, duur: 0 }));
});

test("wijzigen laat andere activiteiten gelijk", () => {
 let lijst = voegToe([], voorbeeld);
 lijst = voegToe(lijst, { ...voorbeeld, titel: "CSS", categorie: "web" });
 const tweedeVoor = lijst[1];
 lijst = wijzig(lijst, 1, { titel: "TS herhalen", duur: 60, status: "bezig" });
 assert.equal(lijst[0]?.titel, "TS herhalen");
 assert.equal(lijst[0]?.duur, 60);
 assert.equal(lijst[0]?.status, "bezig");
 assert.deepEqual(lijst[1], tweedeVoor);
});

test("onbekend ID geeft een fout en verandert niets", () => {
 const lijst = voegToe([], voorbeeld);
 assert.throws(() => wijzigStatus(lijst, 99, "afgerond"), /niet gevonden/);
 assert.throws(() => verwijder(lijst, 99), /niet gevonden/);
 assert.equal(zoekOpId(lijst, 99), undefined);
 assert.equal(lijst[0]?.status, "gepland");
});

test("verwijderen", () => {
 let lijst = voegToe([], voorbeeld);
 lijst = voegToe(lijst, { ...voorbeeld, titel: "CSS" });
 lijst = verwijder(lijst, 1);
 assert.equal(lijst.length, 1);
 assert.equal(zoekOpId(lijst, 1), undefined);
});

test("filteren, sorteren en overzicht", () => {
 let lijst = voegToe([], voorbeeld);
 lijst = voegToe(lijst, { ...voorbeeld, titel: "CSS", categorie: "web", duur: 20, status: "afgerond" });
 lijst = voegToe(lijst, { ...voorbeeld, titel: "Tests", categorie: "testen", duur: 30, status: "gepland" });
 assert.equal(filterOpStatus(lijst, "gepland").length, 2);
 assert.equal(filterOpCategorie(lijst, " WEB ").length, 1);
 assert.deepEqual(sorteerOpDuur(lijst).map(a => a.duur), [20, 30, 45]);
 const o = maakOverzicht(lijst);
 assert.deepEqual(o.perStatus, { gepland: 2, bezig: 0, afgerond: 1 });
 assert.equal(o.totaalMinuten, 95);
});

test("opslag wordt gecontroleerd", () => {
 assert.deepEqual(leesActiviteiten(null), []);
 const goed = JSON.stringify(voegToe([], voorbeeld));
 assert.equal(leesActiviteiten(goed).length, 1);
 assert.throws(() => leesActiviteiten("{kapot"));
 assert.throws(() => leesActiviteiten('{"titel":"geen lijst"}'));
 assert.throws(() => leesActiviteiten('[{"id":1,"titel":"x"}]'));
});

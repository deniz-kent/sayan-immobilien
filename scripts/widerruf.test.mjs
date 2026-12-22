import test from "node:test";
import assert from "node:assert/strict";
import { baueMails, pruefeWiderruf, sendeWiderruf, zuVieleVersuche } from "../src/server/widerruf.ts";

const gueltig = { name: "Erika Beispiel", vertrag: "Maklervertrag vom 01.12.2026", email: "erika@example.com" };

test("prüft Pflichtangaben und meldet Fehler je Feld", () => {
  assert.equal(pruefeWiderruf(gueltig).ok, true);
  const leer = pruefeWiderruf({ name: " ", email: "x" });
  assert.equal(leer.ok, false);
  assert.deepEqual(Object.keys(leer.fehler).sort(), ["email", "name", "vertrag"]);
});

test("entfernt Zeilenumbrüche aus den Angaben", () => {
  const r = pruefeWiderruf({ ...gueltig, name: "Erika\r\nBcc: a@b.de" });
  assert.equal(r.data.name, "Erika Bcc: a@b.de");
});

test("Bestätigung enthält Inhalt, Datum und Uhrzeit", async () => {
  const sent = [];
  const r = await sendeWiderruf(gueltig, async (m) => { sent.push(m); }, new Date("2026-12-22T11:05:09Z"));
  assert.equal(r.bestaetigt, true);
  assert.deepEqual(sent.map((m) => m.to), ["info@sayan-immo.de", gueltig.email]);
  for (const part of [gueltig.vertrag, gueltig.name, "22. Dezember 2026", "12:05:09"]) assert.ok(sent[1].text.includes(part), part);
});

test("Widerruf zählt auch, wenn nur die Bestätigung scheitert", async () => {
  const r = await sendeWiderruf(gueltig, async (m) => { if (m.to === gueltig.email) throw new Error("x"); });
  assert.equal(r.bestaetigt, false);
  await assert.rejects(sendeWiderruf(gueltig, async () => { throw new Error("x"); }));
});

test("bremst nach fünf Versuchen", () => {
  for (let i = 0; i < 5; i++) assert.equal(zuVieleVersuche("1.1.1.1", 1000), false);
  assert.equal(zuVieleVersuche("1.1.1.1", 1000), true);
  assert.equal(zuVieleVersuche("1.1.1.1", 1000 + 11 * 60_000), false);
  assert.ok(baueMails(gueltig, "x").anKunde.text.includes("nur den Eingang"));
});

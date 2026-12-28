import test from "node:test";
import assert from "node:assert/strict";
import { puedeCambiar, puedeBorrar, ruidoValido } from "../module/permisos.mjs";

const pista = { type: "pista", system: { descubierta: true } };
const oculta = { type: "pista", system: { descubierta: false } };
const hipo = { type: "hipotesis", system: {} };

test("se permite lo que hacen los botones del Muro y de la Revelación", () => {
  assert.ok(puedeCambiar(pista, { "system.contexto": "x" }));
  assert.ok(puedeCambiar(pista, { "system.clasificacion": "ruido", "system.ancla": "" }));
  assert.ok(puedeCambiar(hipo, { "system.descartada": true }));
  assert.ok(puedeCambiar(hipo, { "system.pistas": ["abc"] }));
  assert.ok(puedeBorrar(hipo));
  assert.ok([-1, 1, 2].every(ruidoValido));
});

test("se rechaza todo lo demás", () => {
  assert.ok(!puedeCambiar(pista, { "system.descubierta": true }));
  assert.ok(!puedeCambiar(pista, { "system.contexto": "x", "ownership.default": 3 }));
  assert.ok(!puedeCambiar(pista, { system: { contexto: "x" } }));
  assert.ok(!puedeCambiar(pista, {}));
  assert.ok(!puedeCambiar(pista, null));
  assert.ok(!puedeCambiar(oculta, { "system.contexto": "x" }));
  assert.ok(!puedeCambiar({ type: "arma", system: {} }, { name: "x" }));
  assert.ok(!puedeCambiar({ type: "constructor", system: {} }, { name: "x" }));
  assert.ok(!puedeBorrar(pista) && !puedeBorrar({ type: "arma" }) && !puedeBorrar(undefined));
  assert.ok(![0, 5, -5, NaN, "1"].some(ruidoValido));
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { ContractError, validateAdvisory } from "../src/contract.js";

const v2 = { id: "ADV-1001", region: "EU-EAST", risk_level: "elevated", alt_band: "FL200-FL300", issued_at: "2026-11-20T10:00:00Z" };

test("a v2 advisory passes the contract", () => {
  assert.deepEqual(validateAdvisory(v2), v2);
});

test("an advisory without risk_level is rejected", () => {
  const { risk_level, ...rest } = v2;
  assert.throws(() => validateAdvisory(rest), ContractError);
});

test("an advisory without alt_band is rejected", () => {
  const { alt_band, ...rest } = v2;
  assert.throws(() => validateAdvisory(rest), ContractError);
});

const v3 = { id: "ADV-1004", region: "EU-WEST", severity: { level: "elevated" }, altitude: { from: 200, to: 300, unit: "FL" }, issued_at: "2026-12-16T18:14:00Z" };

test("a v3 advisory passes the contract", () => {
  assert.deepEqual(validateAdvisory(v3), v3);
});

test("a v3 advisory with invalid severity level is rejected", () => {
  assert.throws(() => validateAdvisory({ ...v3, severity: { level: "unknown" } }), ContractError);
});

test("a v3 advisory without altitude is rejected", () => {
  const { altitude, ...v3NoAlt } = v3;
  assert.throws(() => validateAdvisory(v3NoAlt), ContractError);
});

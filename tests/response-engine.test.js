const test = require("node:test");
const assert = require("node:assert/strict");
const { generateThomasResponse } = require("../response-engine.js");

const fixedRandom = () => 0;

test("returns a math proof for mathematical prompts", () => {
  const response = generateThomasResponse("prove I am fast using math", fixedRandom);

  assert.match(response, /Theorem|Lemma|Corollary/);
  assert.match(response, /proof/i);
});

test("returns a long distance set for swim prompts", () => {
  const response = generateThomasResponse("give me a long distance swim set", fixedRandom);

  assert.match(response, /Main set/i);
  assert.match(response, /Cooldown/i);
  assert.match(response, /yards/i);
});

test("combines math and swimming when both are requested", () => {
  const response = generateThomasResponse("use mathematics to make a swim workout", fixedRandom);

  assert.match(response, /Proof by induction/);
  assert.match(response, /THOMAS SPECIAL DISTANCE SET/);
});

test("returns holiday challenge for festive swimming prompts", () => {
  const response = generateThomasResponse("make a holiday swimming challenge", fixedRandom);

  assert.match(response, /TWELVE SPLASHES|PEPPERMINT/);
});

test("handles blank input without pretending to be a real model", () => {
  const response = generateThomasResponse("   ", fixedRandom);

  assert.match(response, /empty set/i);
});

test("does not treat meter inside perimeter as a swimming unit", () => {
  const response = generateThomasResponse("calculate the perimeter of a triangle", fixedRandom);

  assert.match(response, /Proof:/);
  assert.doesNotMatch(response, /THOMAS SPECIAL DISTANCE SET/);
});

test("recognizes swimmer and plural pool terminology", () => {
  const response = generateThomasResponse("how should a swimmer handle breathing in crowded pools", fixedRandom);

  assert.match(response, /TECHNIQUE VERDICT/);
});

test("recognizes compact IM notation", () => {
  const response = generateThomasResponse("write a 200IM practice", fixedRandom);

  assert.match(response, /Main set/i);
});

test("does not treat football pools as swimming pools", () => {
  const response = generateThomasResponse("explain the math behind football pools", fixedRandom);

  assert.match(response, /Proof:/);
  assert.doesNotMatch(response, /Main set/i);
});

test("keeps aquatic context in an office pool prompt", () => {
  const response = generateThomasResponse("how should I handle breathing underwater in an office pool", fixedRandom);

  assert.match(response, /TECHNIQUE VERDICT/);
});

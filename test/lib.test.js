import test from "node:test";
import assert from "node:assert/strict";
import { greet, add } from "../src/lib.js";

test("greet returns a friendly message", () => {
  assert.equal(greet("World"), "Hello, World!");
});

test("greet rejects empty names", () => {
  assert.throws(() => greet(""), /name is required/);
});

test("add sums numbers", () => {
  assert.equal(add(2, 3), 5);
});

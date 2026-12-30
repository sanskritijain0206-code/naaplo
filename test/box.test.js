import assert from "node:assert/strict";
import { test } from "node:test";
import { suggestBox } from "../src/calculation/box.js";

// Our starting padding (D09). These are guesses, not measured values.
const HARD_MM = 10;
const FRAGILE_MM = 30;
const SOFT_MM = 5;

function product(length_mm, width_mm, height_mm) {
  return { length_mm, width_mm, height_mm };
}

// Makes a box from its inside size. Each wall is wall_mm thick.
function box(name, length_mm, width_mm, height_mm, wall_mm = 3) {
  return {
    name,
    inside_length_mm: length_mm,
    inside_width_mm: width_mm,
    inside_height_mm: height_mm,
    outside_length_mm: length_mm + 2 * wall_mm,
    outside_width_mm: width_mm + 2 * wall_mm,
    outside_height_mm: height_mm + 2 * wall_mm,
  };
}

const mug = product(100, 90, 90);
const small = box("Small", 150, 150, 150);
const medium = box("Medium", 170, 160, 160);
const big = box("Big", 300, 250, 200);

test("suggests the smallest box that fits a fragile mug", () => {
  const result = suggestBox(mug, FRAGILE_MM, [big, small, medium]);
  assert.equal(result.status, "box_found");
  assert.equal(result.box.name, "Medium");
  assert.deepEqual(result.needed_mm, [160, 150, 150]);
});

test("product type changes the answer: a hard item needs less padding", () => {
  const result = suggestBox(mug, HARD_MM, [big, small, medium]);
  assert.equal(result.box.name, "Small");
});

test("a product that fits exactly is accepted", () => {
  const exact = box("Exact", 160, 150, 150);
  assert.equal(suggestBox(mug, FRAGILE_MM, [exact]).box.name, "Exact");
});

test("a box 1 mm too small is never suggested", () => {
  const tooSmall = box("Too small", 159, 150, 150);
  assert.equal(suggestBox(mug, FRAGILE_MM, [tooSmall]).status, "no_box_fits");
});

test("a product that fits only when turned is accepted", () => {
  const tshirt = product(20, 200, 250);
  const flat = box("Flat", 260, 210, 30);
  assert.equal(suggestBox(tshirt, SOFT_MM, [flat]).box.name, "Flat");
});

test("compares outside volume, not inside volume", () => {
  const thickWalls = box("Thick walls", 160, 150, 150, 20);
  const thinWalls = box("Thin walls", 170, 160, 160, 3);
  const result = suggestBox(mug, FRAGILE_MM, [thickWalls, thinWalls]);
  assert.equal(result.box.name, "Thin walls");
});

test("when no box fits, says so and gives the size needed", () => {
  assert.deepEqual(suggestBox(mug, FRAGILE_MM, [small]), {
    status: "no_box_fits",
    box: null,
    needed_mm: [160, 150, 150],
  });
});

test("a seller with no boxes gets a different answer", () => {
  assert.equal(suggestBox(mug, FRAGILE_MM, []).status, "no_boxes");
});

test("wrong sizes and padding are refused", () => {
  assert.throws(() => suggestBox(product(0, 90, 90), 10, [big]), RangeError);
  assert.throws(
    () => suggestBox(product("100", 90, 90), 10, [big]),
    RangeError,
  );
  assert.throws(() => suggestBox(mug, -1, [big]), RangeError);
});

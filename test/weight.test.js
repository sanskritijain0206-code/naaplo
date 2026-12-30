import assert from "node:assert/strict";
import { test } from "node:test";
import {
  estimateCost,
  sizeWeight,
  totalWeight,
} from "../src/calculation/weight.js";
import indiaPost from "../src/data/india-post.json" with { type: "json" };

function box(length_mm, width_mm, height_mm) {
  return {
    outside_length_mm: length_mm,
    outside_width_mm: width_mm,
    outside_height_mm: height_mm,
  };
}

const medium = box(176, 166, 166);
const big = box(306, 256, 206);

test("total weight adds the product, box and padding", () => {
  assert.equal(totalWeight(400, 150, 50), 600);
});

test("size-based weight matches the courier's rule in cm and kg", () => {
  // 20 x 20 x 20 cm / 5000 = 1.6 kg
  assert.equal(sizeWeight(box(200, 200, 200), 5000), 1600);
});

test("a 600 g mug in the medium box is billed as 1 kg", () => {
  assert.deepEqual(estimateCost(600, medium, indiaPost, "rest_of_india"), {
    status: "available",
    total_g: 600,
    size_g: 970,
    charged_by: "size",
    billed_g: 1000,
    price_paise: 14300,
  });
});

test("the same mug in the big box is billed as 4 kg", () => {
  const result = estimateCost(600, big, indiaPost, "rest_of_india");
  assert.equal(result.size_g, 3228);
  assert.equal(result.billed_g, 4000);
  assert.equal(result.price_paise, 56000);
});

test("a heavy product is billed by its real weight", () => {
  const result = estimateCost(1800, medium, indiaPost, "same_state");
  assert.equal(result.charged_by, "weight");
  assert.equal(result.price_paise, 17800);
});

test("a weight exactly on a price step stays in that step", () => {
  const result = estimateCost(1000, medium, indiaPost, "same_city");
  assert.equal(result.billed_g, 1000);
  assert.equal(
    estimateCost(1001, medium, indiaPost, "same_city").billed_g,
    1500,
  );
});

test("no price or no rule gives not available, never a guess", () => {
  const notAvailable = { status: "not_available" };
  const noRule = { ...indiaPost, divisor: null };
  assert.deepEqual(estimateCost(600, medium, indiaPost, "moon"), notAvailable);
  assert.deepEqual(
    estimateCost(5001, medium, indiaPost, "same_city"),
    notAvailable,
  );
  assert.deepEqual(
    estimateCost(600, medium, noRule, "same_city"),
    notAvailable,
  );
});

test("a missing box weight is refused", () => {
  assert.throws(() => totalWeight(400, undefined, 50), RangeError);
});

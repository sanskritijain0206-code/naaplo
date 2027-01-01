import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateParcel } from "../src/calculation/estimate.js";
import indiaPost from "../src/data/india-post.json" with { type: "json" };

// Made-up mug and boxes. The prices are real India Post prices.
const mug = {
  length_mm: 100,
  width_mm: 90,
  height_mm: 90,
  weight_g: 400,
  selling_paise: 59900,
  product_paise: 25000,
  packing_paise: 3000,
};
const fragile = { thickness_mm: 30, weight_g: 50 };

// Makes a box from its inside size, with walls 3 mm thick.
function box(name, length_mm, width_mm, height_mm, weight_g) {
  return {
    name,
    weight_g,
    inside_length_mm: length_mm,
    inside_width_mm: width_mm,
    inside_height_mm: height_mm,
    outside_length_mm: length_mm + 6,
    outside_width_mm: width_mm + 6,
    outside_height_mm: height_mm + 6,
  };
}

const small = box("Small", 150, 150, 150, 100);
const medium = box("Medium", 170, 160, 160, 150);
const big = box("Big", 300, 250, 200, 300);

function estimate(product, boxes, zone = "rest_of_india") {
  return estimateParcel(product, fragile, boxes, indiaPost, zone);
}

test("gives the box, cost, profit and saving together", () => {
  const result = estimate(mug, [big, small, medium]);
  assert.equal(result.box.name, "Medium");
  assert.equal(result.cost.total_g, 600); // 400 + 150 + 50
  assert.equal(result.cost.size_g, 970); // 176 x 166 x 166 / 5000
  assert.equal(result.cost.charged_by, "size");
  assert.equal(result.cost.billed_g, 1000);
  assert.equal(result.cost.delivery_paise, 16874); // ₹143 + 18% GST
  assert.equal(result.profit_paise, 15026);
  assert.equal(result.bigger_box.name, "Big");
  assert.equal(result.bigger_delivery_paise, 66080); // ₹560 + 18% GST
  assert.equal(result.saving_paise, 49206);
});

test("only one box fits, so there is no saving", () => {
  const result = estimate(mug, [small, medium]);
  assert.equal(result.bigger_box, null);
  assert.equal(result.saving_paise, null);
  assert.equal(result.profit_paise, 15026);
});

test("no box fits, so there is no cost or profit", () => {
  const result = estimate(mug, [small]);
  assert.equal(result.status, "no_box_fits");
  assert.deepEqual(result.needed_mm, [160, 150, 150]);
  assert.equal(result.cost, undefined);
});

test("no saved boxes", () => {
  assert.equal(estimate(mug, []).status, "no_boxes");
});

test("no price for the zone means no profit and no saving", () => {
  const result = estimate(mug, [medium, big], "unknown_zone");
  assert.equal(result.cost.status, "not_available");
  assert.equal(result.profit_paise, null);
  assert.equal(result.saving_paise, null);
});

test("warns when box and padding weight cross a price step", () => {
  // 900 g alone is in the 1 kg step. With 200 g added it goes to 1.5 kg.
  const heavyMug = { ...mug, weight_g: 900 };
  const result = estimate(heavyMug, [medium]);
  assert.equal(result.cost.billed_g, 1500);
  assert.equal(result.step_warning, true);
  assert.equal(estimate(mug, [medium]).step_warning, false);
});

test("a box without a weight is refused", () => {
  const noWeight = { ...medium, weight_g: undefined };
  assert.throws(() => estimate(mug, [noWeight]), RangeError);
});

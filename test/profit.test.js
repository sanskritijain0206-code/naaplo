import assert from "node:assert/strict";
import { test } from "node:test";
import {
  calculateProfit,
  calculateSaving,
  deliveryCost,
} from "../src/calculation/profit.js";

// Made-up amounts for one mug: sells for ₹599, costs ₹250, packing ₹30.
const mug = { selling_paise: 59900, product_paise: 25000, packing_paise: 3000 };

const mediumBox = { status: "available", price_paise: 14300 };
const bigBox = { status: "available", price_paise: 56000 };
const noPrice = { status: "not_available" };

test("adds 18% GST to the delivery price", () => {
  assert.equal(deliveryCost(mediumBox, 18), 16874);
  assert.equal(deliveryCost(bigBox, 18), 66080);
});

test("GST is rounded to a whole paisa", () => {
  // 18% of 2803 is 504.54, so GST is 505
  const estimate = { status: "available", price_paise: 2803 };
  assert.equal(deliveryCost(estimate, 18), 3308);
});

test("the medium box gives a profit of ₹150.26", () => {
  assert.equal(calculateProfit(mug, 16874), 15026);
});

test("the big box gives a loss of ₹341.80", () => {
  assert.equal(calculateProfit(mug, 66080), -34180);
});

test("the medium box saves ₹492.06", () => {
  assert.equal(calculateSaving(16874, 66080), 49206);
});

test("no delivery price means no profit and no saving", () => {
  const delivery_paise = deliveryCost(noPrice, 18);
  assert.equal(delivery_paise, null);
  assert.equal(calculateProfit(mug, delivery_paise), null);
  assert.equal(calculateSaving(delivery_paise, 66080), null);
  assert.equal(calculateSaving(16874, null), null);
});

test("a missing or negative amount is refused", () => {
  const noPacking = { selling_paise: 59900, product_paise: 25000 };
  const negative = { ...mug, product_paise: -1 };
  assert.throws(() => calculateProfit(noPacking, 16874), RangeError);
  assert.throws(() => calculateProfit(negative, 16874), RangeError);
});

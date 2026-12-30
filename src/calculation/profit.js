// Finds the profit and the saving (FR-010, FR-025, BR-07 to BR-09).
// All money is whole paise. null means "we don't know", never zero.
import { checkWholeNumber } from "./box.js";

// Adds GST to the price from estimateCost.
export function deliveryCost(estimate, gst_percent) {
  if (estimate.status !== "available") return null;
  checkWholeNumber("gst_percent", gst_percent, 0);
  const gst_paise = Math.round((estimate.price_paise * gst_percent) / 100);
  return estimate.price_paise + gst_paise;
}

// What the seller keeps. Below zero means a loss.
export function calculateProfit(amounts, delivery_paise) {
  for (const name of ["selling_paise", "product_paise", "packing_paise"]) {
    checkWholeNumber(name, amounts[name], 0);
  }
  if (delivery_paise === null) return null;
  return (
    amounts.selling_paise -
    amounts.product_paise -
    amounts.packing_paise -
    delivery_paise
  );
}

// How much less the suggested box costs than the next bigger box.
export function calculateSaving(suggested_paise, bigger_paise) {
  if (suggested_paise === null || bigger_paise === null) return null;
  return bigger_paise - suggested_paise;
}

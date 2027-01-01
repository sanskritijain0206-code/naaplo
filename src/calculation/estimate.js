// Joins the box, weight and profit rules into one answer for one parcel.
// It only takes plain values, so it works without the server or database.
import { suggestBox } from "./box.js";
import { calculateProfit, calculateSaving, deliveryCost } from "./profit.js";
import { estimateCost, totalWeight } from "./weight.js";

// One courier's cost for sending the product in one box.
function costInBox(product, padding, box, courier, zone) {
  const total_g = totalWeight(product.weight_g, box.weight_g, padding.weight_g);
  const estimate = estimateCost(total_g, box, courier, zone);
  return {
    ...estimate,
    delivery_paise: deliveryCost(estimate, courier.gst_percent),
  };
}

// True if the box and padding weight push the parcel to a higher price step.
function crossesStep(product, box, courier, zone, cost) {
  if (cost.status !== "available") return false;
  const productOnly = estimateCost(product.weight_g, box, courier, zone);
  return productOnly.billed_g < cost.billed_g;
}

// padding has thickness_mm (each side) and weight_g.
export function estimateParcel(product, padding, boxes, courier, zone) {
  const suggestion = suggestBox(product, padding.thickness_mm, boxes);
  const { box } = suggestion;
  if (box === null) return suggestion;

  const cost = costInBox(product, padding, box, courier, zone);

  // Ask again without the suggested box to find the next bigger one that fits.
  const otherBoxes = boxes.filter((b) => b !== box);
  const biggerBox = suggestBox(product, padding.thickness_mm, otherBoxes).box;
  const biggerCost =
    biggerBox && costInBox(product, padding, biggerBox, courier, zone);
  const bigger_paise = biggerCost ? biggerCost.delivery_paise : null;

  return {
    ...suggestion,
    courier: courier.name,
    price_date: courier.price_date,
    cost,
    step_warning: crossesStep(product, box, courier, zone, cost),
    profit_paise: calculateProfit(product, cost.delivery_paise),
    bigger_box: biggerBox,
    bigger_delivery_paise: bigger_paise,
    saving_paise: calculateSaving(cost.delivery_paise, bigger_paise),
  };
}

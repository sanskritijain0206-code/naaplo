// Finds the billed weight and delivery cost (FR-009, FR-020, FR-024, BR-03 to
// BR-06, BR-09). Weights are whole grams, sizes millimetres and money paise.
import { checkWholeNumber } from "./box.js";

// Product + empty box + padding: what the weighing machine would show.
export function totalWeight(product_g, box_g, padding_g) {
  checkWholeNumber("product_g", product_g, 1);
  checkWholeNumber("box_g", box_g, 1);
  checkWholeNumber("padding_g", padding_g, 0);
  return product_g + box_g + padding_g;
}

// The courier's rule is cm x cm x cm / divisor = kg.
// With millimetres, the same rule gives grams: mm x mm x mm / divisor = g.
export function sizeWeight(box, divisor) {
  checkWholeNumber("divisor", divisor, 1);
  for (const side of ["length", "width", "height"]) {
    const name = `outside_${side}_mm`;
    checkWholeNumber(name, box[name], 1);
  }
  const volume_mm3 =
    box.outside_length_mm * box.outside_width_mm * box.outside_height_mm;
  return Math.ceil(volume_mm3 / divisor);
}

// Estimates one courier's cost for one box. It never guesses a price.
export function estimateCost(total_g, box, courier, zone) {
  checkWholeNumber("total_g", total_g, 1);
  if (!courier.divisor) return { status: "not_available" };

  const size_g = sizeWeight(box, courier.divisor);
  const charged_g = Math.max(total_g, size_g);

  // Rates go from light to heavy, so the first one that is enough is ours.
  const rates = courier.rates[zone] ?? [];
  const rate = rates.find((r) => charged_g <= r.max_weight_g);
  if (!rate) return { status: "not_available" };

  return {
    status: "available",
    total_g,
    size_g,
    charged_by: size_g > total_g ? "size" : "weight",
    billed_g: rate.max_weight_g,
    price_paise: rate.price_paise,
  };
}

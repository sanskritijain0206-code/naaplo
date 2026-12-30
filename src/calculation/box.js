// Finds the smallest box that fits a product (FR-006, FR-007, BR-01, BR-02).
// All sizes are whole millimetres. There is no screen or database code here.

// Stops wrong input early. Text like "90" would otherwise give a wrong answer.
export function checkWholeNumber(name, value, smallest) {
  if (!Number.isInteger(value) || value < smallest) {
    throw new RangeError(`${name} must be a whole number, ${smallest} or more`);
  }
}

// Sorting from big to small means a turned product still compares correctly.
function bigToSmall(sizes) {
  return sizes.sort((a, b) => b - a);
}

// The inside size a box needs: the product plus padding on both sides.
export function neededInsideSize(product, padding_mm) {
  checkWholeNumber("padding_mm", padding_mm, 0);
  for (const name of ["length_mm", "width_mm", "height_mm"]) {
    checkWholeNumber(name, product[name], 1);
  }
  return bigToSmall([
    product.length_mm + 2 * padding_mm,
    product.width_mm + 2 * padding_mm,
    product.height_mm + 2 * padding_mm,
  ]);
}

function fits(needed_mm, box) {
  const inside_mm = bigToSmall([
    box.inside_length_mm,
    box.inside_width_mm,
    box.inside_height_mm,
  ]);
  return needed_mm.every((size, i) => size <= inside_mm[i]);
}

function outsideVolume(box) {
  return box.outside_length_mm * box.outside_width_mm * box.outside_height_mm;
}

// Returns a status, the suggested box (or null) and the inside size needed.
export function suggestBox(product, padding_mm, boxes) {
  const needed_mm = neededInsideSize(product, padding_mm);

  if (boxes.length === 0) {
    return { status: "no_boxes", box: null, needed_mm };
  }

  const fittingBoxes = boxes.filter((box) => fits(needed_mm, box));
  if (fittingBoxes.length === 0) {
    return { status: "no_box_fits", box: null, needed_mm };
  }

  // Couriers measure the outside of the box, so compare the outside volume.
  fittingBoxes.sort((a, b) => outsideVolume(a) - outsideVolume(b));
  return { status: "box_found", box: fittingBoxes[0], needed_mm };
}

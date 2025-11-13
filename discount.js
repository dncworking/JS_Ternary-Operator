"use strict";

function discountEligibility(num) {
  return num >= 100 ? "Discount applied" : "No discount";
}

console.log(discountEligibility(125));
console.log(discountEligibility(15));

"use strict";

function divisibleBy5(num) {
  return num % 5 === 0 ? "Divisible" : "Not divisible";
}

console.log(divisibleBy5(10));
console.log(divisibleBy5(8));
console.log(divisibleBy5(50));

console.log(divisibleBy5(0));

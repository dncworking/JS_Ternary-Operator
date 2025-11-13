"use strict";

function validUsername(username) {
  return username.length >= 4 ? "Valid" : "Too short";
}

console.log(validUsername("dominyka"));
console.log(validUsername("dom"));
console.log(validUsername("domi"));

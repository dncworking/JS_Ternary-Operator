"use strict";

function loginStatus(isLoggedIn) {
  return isLoggedIn ? "Welcome back!" : "Please log in";
}

console.log(loginStatus(true));
console.log(loginStatus(false));

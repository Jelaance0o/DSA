let prompt = require("prompt-sync")();

let n = Number(prompt("Enter a number: "))
let copy = n
let sum = 0
let count = 0

for (let i = 1; i <= n/2; i++) {
  if (n % i === 0) {
    sum = sum + i
  }
}

(sum > copy)?console.log("Yess"):console.log("No")
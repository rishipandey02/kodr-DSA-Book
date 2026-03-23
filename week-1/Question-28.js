// Factorial of a number

const prompt = require("prompt-sync")()

let n = Number(prompt("Enter integer : "))

let factorial = 1 

for(let i=n; i>=1; i--){

    // factorial ==> factorial*i
    factorial*=i
}
console.log(factorial)
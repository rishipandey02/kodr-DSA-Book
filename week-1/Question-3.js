// Q.3  Accept two integers from user and print the sum (Ex - The sum of 45 & 12 = 57)

const prompt = require("prompt-sync")()
let num1 = Number (prompt("Enter First Number: "));
let num2 = Number(prompt("Enter Second Number: "));

const sum = num1 + num2 ;
console.log(`The sum of ${num1} & ${num2} is :${sum}`)
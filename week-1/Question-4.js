
// Q.4  Accept the User's name, age and print in following manner (Ex - Hello Shery, you are 12 years old.)

const prompt = require("prompt-sync")()

let name = String(prompt("Enter your Name: "))
let age = String(prompt("Enter your Age: "))

console.log(`Hello ${name},You are ${age} years old.`)

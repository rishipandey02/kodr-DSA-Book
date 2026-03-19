// Q.5  Solve Increment & decrement operator questions

const prompt = require("prompt-sync")()
let a = Number(prompt("Enter a number"))
// console.log(`before increment ${a}`)
console.log(`before decrement a is ${a}`)

// let b = ++a    //pre increment
// console.log(b)

// let b = a++  //post increment
console.log(b)
console.log(`after post increment ${a}`)

// let b = --a
console.log(`after pre decrement b :${b}`)
console.log(`after pre decrement a :${a}`)

 let b = a--
console.log(`after post decrement b :${b}`)
console.log(`after post decrement a :${a}`)
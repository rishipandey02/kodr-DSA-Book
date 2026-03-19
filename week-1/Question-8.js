// Q.8 Accept the parameters and calculate the Compound Interest & print it on STDOUT (Use Math class methods)

const prompt = require("prompt-sync")()
let principle = Number(prompt("Enter principle : "))
let rate = Number(prompt("Enter Rate of Intrest : "))
let time = Number(prompt("Enter time : "))

const CompoundIntrest = ((principle * Math.pow((100+rate)/100,time)) - principle).toFixed(2)
console.log(`The Compound Intrest of given Data is ${CompoundIntrest}`)
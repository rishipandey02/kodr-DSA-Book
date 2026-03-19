// Q.11 Find circumference and area of circle


const prompt = require("prompt-sync")()
let Radius = Number(prompt("Enter Radius of Circle : "))

const Area = (Math.PI * Math.pow(Radius,2)).toFixed()
const Circumference = (2 * (Math.PI * Radius)).toFixed()
console.log(`The Area of Circle is : ${Area}`)
console.log(`The Area of Circumference is : ${Circumference}`)
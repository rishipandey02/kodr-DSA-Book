// Q.9 Accept the three sides of triangle and calculate the area using Heron's formula

const prompt = require("prompt-sync")()
let FirstSide = Number(prompt("Enter First Side of Triangle : "))
let SecondSide = Number(prompt("Enter Second Side of Triangle : "))
let ThirdSide = Number(prompt("Enter Third Side of Triangle : "))

const SemiPerimeter = (FirstSide + SecondSide + ThirdSide)/2

const Area = Math.sqrt(SemiPerimeter * (SemiPerimeter - FirstSide) * (SemiPerimeter - SecondSide) * (SemiPerimeter - ThirdSide))
console.log(`The Area of Triangle with Hero's Formula is : ${Area} unit`)
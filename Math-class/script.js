// Q.7 Accept the length and width of a rectangle. Calculate & print the area and perimeter.
//  const prompt = require("prompt-sync")()

//  let length = Number(prompt("Enter Length of Rectangle: "))
//  let width = Number(prompt("Enter Width of Rectangle : "))

//  const area = length * width;
//  const perimeter =( 2 * (length + width));

//  console.log(`The Area of Rectangle is ${area} unit`)
//  console.log(`The Perimeter of Rectangle is ${perimeter} unit`)


// Q.8 Accept the parameters and calculate the Compound Interest & print it on STDOUT (Use Math class methods)

// const prompt = require("prompt-sync")()
// let principle = Number(prompt("Enter principle : "))
// let rate = Number(prompt("Enter Rate of Intrest : "))
// let time = Number(prompt("Enter time : "))

// const CompoundIntrest = ((principle * Math.pow((100+rate)/100,time)) - principle).toFixed(2)
// console.log(`The Compound Intrest of given Data is ${CompoundIntrest}`)

// Q.9 Accept the three sides of triangle and calculate the area using Heron's formula

// const prompt = require("prompt-sync")()
// let FirstSide = Number(prompt("Enter First Side of Triangle : "))
// let SecondSide = Number(prompt("Enter Second Side of Triangle : "))
// let ThirdSide = Number(prompt("Enter Third Side of Triangle : "))

// const SemiPerimeter = (FirstSide + SecondSide + ThirdSide)/2

// const Area = Math.sqrt(SemiPerimeter * (SemiPerimeter - FirstSide) * (SemiPerimeter - SecondSide) * (SemiPerimeter - ThirdSide))
// console.log(`The Area of Triangle with Hero's Formula is : ${Area} unit`)

// Q.10 Find surface area of sphere
// Sphere → 4πr²
// r = radius

// const prompt = require("prompt-sync")()
// let Radius = Number(prompt("Enter Radius of Sphere : "))

// const SurfaceArea = Math.trunc(4 * (3.14 *(Math.pow(Radius,2))))
// console.log(`The Surface Area of Sphere is : ${SurfaceArea} unit`)

// Q.11 Find circumference and area of circle
// const prompt = require("prompt-sync")()
// let Radius = Number(prompt("Enter Radius of Circle : "))

// const Area = (Math.PI * Math.pow(Radius,2)).toFixed()
// const Circumference = (2 * (Math.PI * Radius)).toFixed()
// console.log(`The Area of Circle is : ${Area}`)
// console.log(`The Area of Circumference is : ${Circumference}`)
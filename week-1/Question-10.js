// Q.10 Find surface area of sphere
// Sphere → 4πr²
// r = radius

const prompt = require("prompt-sync")()
let Radius = Number(prompt("Enter Radius of Sphere : "))

const SurfaceArea = Math.trunc(4 * (3.14 *(Math.pow(Radius,2))))
console.log(`The Surface Area of Sphere is : ${SurfaceArea} unit`)
// Q.7 Accept the length and width of a rectangle. Calculate & print the area and perimeter.

 const prompt = require("prompt-sync")()

 let length = Number(prompt("Enter Length of Rectangle: "))
 let width = Number(prompt("Enter Width of Rectangle : "))

 const area = length * width;
 const perimeter =( 2 * (length + width));

 console.log(`The Area of Rectangle is ${area} unit`)
 console.log(`The Perimeter of Rectangle is ${perimeter} unit`)
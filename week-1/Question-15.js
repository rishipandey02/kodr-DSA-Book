// Accept an integer and check whether it is an even number or odd.

const prompt = require("prompt-sync")()

let number = Number(prompt("Enter A Number"))

if(number % 2 === 0){
    console.log(`The number ${number} is Even`)
}else{
    console.log(`The number ${number} is odd`)
}
// Accept three numbers and print the greatest among them

const prompt = require("prompt-sync")()

let firstNumber = Number(prompt("Enter First Number: "))
let secondNumber = Number(prompt("Enter Second Number: "))
let thirdNumber = Number(prompt("Enter Third Number: "))

if(firstNumber > secondNumber && firstNumber > thirdNumber){
    console.log(`${firstNumber} is Gratest Among Them`)
}else if(secondNumber > firstNumber && secondNumber > thirdNumber){
    console.log(`${secondNumber} is Gratest Among Them`)
}else{
    console.log(`${thirdNumber} is Gratest Among Them`)
}
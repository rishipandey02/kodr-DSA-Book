// Accept two numbers and print the greatest between them

const prompt = require("prompt-sync")()

let firstNumber = Number(prompt("Enter First Number"));
let secondNumber = Number(prompt("Enter Second Number"));

if(firstNumber > secondNumber){
    console.log(`The Greatest Number Between ${firstNumber} and ${secondNumber} is : ${firstNumber}`)
}else if(firstNumber == secondNumber){
    console.log("Both Are Equal")
}else{
    console.log(`The Greatest Number Between ${firstNumber} and ${secondNumber} is : ${secondNumber}`) 
}
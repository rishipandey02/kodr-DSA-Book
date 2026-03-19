// Accept a day number between 1-7 and print the corresponding day name.

const prompt = require("prompt-sync")()

let number = Number(prompt("Enter A Day"))

if(number === 1){
    console.log("ToDay is Sunday")
}else if (number === 2){
    console.log("Today is Monday")
}else if (number === 3){
    console.log("Today is Tuesday")
}else if (number === 4){
    console.log("Today is Wednesday")
}else if (number === 5){
    console.log("Today is Thursday")
}else if (number === 6){
    console.log("Today is Friday")
}else if (number === 7){
    console.log("Today is Saturday")
}else{
    console.log("Please Enter a valid Number ")
}
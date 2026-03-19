// Accept a year and check if it a leap year or not (google to find out what's a leap year)

const prompt = require("prompt-sync")()

let year = Number(prompt("Enter A Year"))

if((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0){
    console.log(`The Year ${year} is Leap Year`)
}else{
    console.log(`The Year ${year} is Not A Leap Year`)
}
// Print the sum of all even & odd numbers in a range separately.

const prompt = require("prompt-sync")()

let start = Number(prompt("Enter Start integer  : "))
let end = Number(prompt("Enter End integer  : "))

let sumOfOdd = 0
let sumOfEven = 0

for(let i=start; i<=end; i++){
    if(i%2 == 0){
        sumOfEven+=i
    }else{
        sumOfOdd+=i
    }
}

console.log(`In between ${start} and ${end} the Sum of Even is : ${sumOfEven}`)
console.log(`In between ${start} and ${end} the Sum of Odd is : ${sumOfOdd}`)
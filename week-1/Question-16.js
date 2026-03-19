// Accept name and age from the user. Check if the user is a valid voter or not. (Valid - Hello Shery, You are a valid voter. Invalid - Sorry Shery, you can't cast the vote. Part 2 - Print after how many years the user will be eligible)

const prompt = require("prompt-sync")()

let name = String(prompt("Enter Your Name : "))
let age = Number(prompt("Enter Your Age : "))
let canVote = 18 - age

if(age >= 18){
    console.log(`Hello ${name}, You are a valid voter`)
}else{
   console.log(`Sorry ${name}, You can't cast vote`) 
   console.log(`sorry ${name}, you can vote after ${canVote} years`)
}
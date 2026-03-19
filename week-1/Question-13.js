// Accept the gender from the user as char and print the respective greeting message (Ex - Good Morning Sir (on the basis of gender))

const prompt = require("prompt-sync")()

let gender = prompt("Enter your Gender : ")

if( gender === "m" || gender === "M"){
    console.log("Good Morning Sir")
}else if (gender === "f" || gender === "F"){
    console.log("Good Morning Mam")
}else{
    console.log("Invalid Input")
}
// Extend the previous program and handle the wrong inputs. Print Good Morning Sir for input m or M & Good morning Ma'am for input F or f, else print Wrong Input.

const prompt = require("prompt-sync")()

let gender = prompt("Enter your Gender : ")

if( gender === "m" || gender === "M"){
    console.log("Good Morning Sir")
}else if (gender === "f" || gender === "F"){
    console.log("Good Morning Mam")
}else{
    console.log("Wrong Input")
}
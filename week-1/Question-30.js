// print all the factors of a number


const prompt = require("prompt-sync")()

let n = Number(prompt("Enter integer : "))

for(let i=1; i <=n; i++){
    if(n%i === 0){
        console.log(i)
    }
}
// Sum up to n terms.

const prompt = require("prompt-sync")()

let n = prompt("Enter integer : ")

let sum = 0

for(let i=0; i<=n; i++){
 sum+=i
}
console.log(sum)
  
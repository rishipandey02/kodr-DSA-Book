// Shop discount

const prompt = require("prompt-sync")()

let amount = Number(prompt("Enter Shoping Amount"))

let discount = 0;

if(amount >= 0 && amount <= 5000){ discount = 0}
else if(amount >5000 && amount <= 7000){ discount = 5}
else if(amount >7000 && amount <= 10000){ discount = 10}
else{ discount = 20}

const totalAmount = (amount -(amount*discount/100))
console.log(`Total Payble Amount After Discount is : ${totalAmount}`)
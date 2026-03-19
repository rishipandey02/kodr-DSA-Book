// Q.6  Accept two numbers from user and swap their values (Part 2 - Swap without using third variable)
//  part 1 with 3 variable

let a = 10;
let b = 20;

// swaping
let third_variable = a
console.log(`after asign a in third is :${third_variable}`)  

a = b
console.log(`after asign b in a is : ${a}`)

b = third_variable
console.log(`after asign third in b is : ${b}`)

//  without third variable

[a,b]=[b,a];
console.log(a);
console.log(b);  

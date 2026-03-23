// Accept an English alphabet from user and check if it is a consonant or a vowel.

const prompt = require("prompt-sync")()
let word = ( String(prompt("Enter a word : ")).toLowerCase())

if(word === "a" || word === "e" || word === "i" || word === "o" || word === "u"){
    console.log("Enter String is Vowel")
}else{console.log("Enter String is consonent")}



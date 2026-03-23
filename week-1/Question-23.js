	// Accept an integer and Print \Hello World\" n times"

    const prompt = require("prompt-sync")()
    let n = Number(prompt("Enter the integer : "))

    
    for(let i=1; i<=n; i++ ){
        console.log("Hello World")
    }
    
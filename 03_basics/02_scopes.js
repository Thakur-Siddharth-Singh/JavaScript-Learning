// if(1){
//     let a = 10
//     const b = 20
//     var c = 30 
// }


// console.log(c)
// // console.log(a)


// {} curly braces ko hi scope bolte hain.

function one(){
    const username = "Siddharth"

    function two(){
        const website = "youtube"
        console.log(username)

    }

    // console.log(website)

    two()
}

// one()

if(true){
    const username = "Siddharth"

    if(username === "Siddharth"){
        const website = " youtube"
    }

    // console.log(website);
}

// console.log(username)


// ***************************INTERESTING***************************


console.log(addOne(3))  //function  definition se pehle bhi usko access kar sakte hain


function addOne(num){
    return num+1
}



// Neeche wala function hi hai lekin is type ke funtion represemtation ko expression bolte hain.
// Lekin is type ke representation mein funtion ko definitionse pehle access nahi kar sakte.

const addTwo = function(num){
    return num+2
}

console.log(addTwo(5))
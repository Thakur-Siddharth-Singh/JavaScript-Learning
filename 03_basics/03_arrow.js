const user = {
    username: "Siddharth",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`)
        // console.log(this)ṇ
    }
}

// user.welcomeMessage()

// console.log(this)


function chai(){
    let userName = "Siddharth"
    console.log(this.userName)    // this objects ke andar kaam karta hai functions ke andar kaam nahi kar pa raha hai.
    console.log(this)
}

chai()

console.log("************************************* ARROW FUNCTIONS **************************************")

//  ****************************************** ARROW FUNCTION DECLARATION *****************************************

// const biscuit = function(){

// }

// "function" keyword remove kar do aur round brackets ke aage "=>" arrow laga do...


const biscuit = () =>{
    let username = "Shivansh"
    console.log(this.username)
    console.log(this)
}

biscuit();


// ARROW FUNCTION

() => {
    console.log("Hello")
}

const addTwo = (num1, num2) => {
    return num1 + num2;
}


console.log(addTwo(4,3))

// Implicit return tehnique: In this method we remove curly braces and return keyword is also discarded.

const subTwo = (num1,num2) => num1-num2;
// const subTwo = (num1,num2) => (num1-num2);    //********** Both are same : Agar curly braces use kiya to return keyword likhna padega aur 

console.log(subTwo(3,13.3))






console.log("*******************************------------------************************")

const fun1 = (num1,num2) => {username: "username"}   // Parentheses nahi lage hain isliye undefined print ho raha hai.

const fun2 = (num1,num2) => ({username: "username"})


console.log(fun1(3,4))

console.log(fun2(5,4))


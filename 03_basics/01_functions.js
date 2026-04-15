function sayMyName(){
    console.log("Siddharth");
    console.log("Singh");
};

// sayMyName()


function addTwoNumbers(number1, number2){
    return (number1+number2);
}

addTwoNumbers(5,4.4)

const result = addTwoNumbers(3,5)

console.log(result)

console.log("-----------------1----------------------")

function loginUserMessage(username="Sam"){
    if(username === undefined){
        console.log("Please enter a username.")
        return 
    }
    return `${username} just logged in.`
}

console.log(loginUserMessage())


console.log("-----------------2----------------------")



// Assume a sitution in which we are designing a shopping cart and we want to calculate to cart value (in this situation we do not have
// have the exact number of arguments which will be passed to the function.)

// In this situation we use REST OPERATOR "..." 
// Depending on the usecase inhi 3 dots ko rest operator bhi bola jata hai aur inhi ko spread operator bhi bola jata hai.


function calculateCartPrice(...num1){
    return num1
}

console.log(calculateCartPrice(100,50,20))   //We'll get array as an output.


// CRITICAL SCENARIO

function addCardPrice(val1,val2,...num1){
    return num1;   // Is case me starting ke 2 arguments val1, val2 me store ho jayenge aur agar ab function ko 3 se 
    // argument dekar
}

console.log(addCardPrice(50))  
console.log(addCardPrice(10,25))
console.log(addCardPrice(30,20,45))



console.log("-----------------2----------------------")

//  PASSING OBJECTS TO FUNCTIONS

const user = {
    username: "Siddharth",
    price: 199
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)
}


handleObject({
    username: "Shivansh",
    price: 299
})


console.log("-----------------3----------------------")

//  PASSING ARRAYS TO FUNCTIONS



const myNewArray = [200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray))


const fun = function(val){
    console.log(`Hello, This is function stored in the variable ${val}`);
}

fun(244);
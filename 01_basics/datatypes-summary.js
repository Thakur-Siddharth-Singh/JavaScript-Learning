// Primitive Data Types  (Ye humesha call by value hote hain)

// 7 types : String, Number, Boolean, null, undefined, symbol, BigInt


// Non Primitive  (ye humesha call by reference hote hain)

// Array, Objects, Functions


const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id === anotherId)


// Array : array in js is represented using square braces

const heroes = ["I","Me","self"];

// Object : object in js is represented using curly braces in key value pair.

let myObj = {

    name: "sidd",
    age: 22
};

console.table([heroes , myObj]);


const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof myFunction)








/* ------------------------------------------------------------------------------ */


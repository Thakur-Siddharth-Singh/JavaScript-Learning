/*
If we want some method named like "truelength" which calculates true length of any string after removing any leading or trailing whictespaces (if present).
Although we can do it by using "objectName.trim().length" but we can also create our own string (or object) method.
*/

// let myName = "Siddharth       ";
// let myNewName = "Shivansh    ";
// console.log(myName.truelength);


let myHeros = ['thor',"spiderman"];


let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}


Object.prototype.siddharth = function(){
    console.log(`siddharth is present in  all objects.`);
}

heroPower.siddharth()
myHeros.siddharth()

// Aisa karne se har object (string, array, etc) mein siddharth naam ka method a  chuka hai.
// Lekin kya agar sirf array ko hi aisa koi method denge to wo baaki objects me jayega???????????

Array.prototype.shivansh = function(){
    console.log(`shivansh is present in arrays.`)
}

myHeros.shivansh()
// heroPower.shivansh()      => It gives error





// INHERITANCE

const  User ={
    name: "chai",
    email: "chai@example.com"
}


const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport  //This will link TASupport with TeachingSupport
}


Teacher.__proto__ = User  // Teacher bhi user ki property access kar sakta hai.


// modern syntax

// Object.setPrototypeOf => Sets the prototype of a specified object o to object proto or null. Returns the object o.

Object.setPrototypeOf(TeachingSupport,Teacher)   // => TeachingSupport accesses properties of Teacher


console.log("------------------------------------------------------")



let myName = "   Siddharth       ";
let myNewName = "Shivansh    ";

String.prototype.truelength = function(){
    console.log(`${this}`);
    console.log(`${this.name}`);
    console.log(`True length is : ${this.trim().length}`);
}

console.log(myName.truelength());


"MyOne".truelength();
"icecream".truelength();
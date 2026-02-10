// for of loop

// SYNTAX :
// for (const element of object) {
    
// }

// NOTE:
// we can also use break and continue statements here.

const arr = [1,2,3,4,5]

for (const val of arr){
    console.log(val)
}

console.log("*****************************************************************")

const greetings = "Hello world!";

for(const greet of greetings){
    console.log(greet)
}


console.log("*****************************************************************")



// MAPS

// The Map object holds key-value pairs and remembers the original insertion order of the keys. 
// Any value (both objects and primitive values) may be used as either a key or a value.

// Maps holds only unique value

const myMap = new Map()
myMap.set("IN","India")
myMap.set("USA","United States of America")
myMap.set("Fr","France")
myMap.set("IN","India")

console.log(myMap)

console.log("*****************************************************************")


for(const val of myMap){
    console.log(val)    //It prints each key-value pair as an array
}


console.log("*****************************************************************")

for(const [key, value] of myMap){
    // console.log(key, "=>", value)
    console.log(`${key} => ${value}`)
}


console.log("*****************************************************************")

const myObject = {
    game1: 'NFS',
    game2: "spiderman"
};

for(const [key,value] of myObject){
    console.log(key, "=>", value)   // error : myObject is not iterable.
}
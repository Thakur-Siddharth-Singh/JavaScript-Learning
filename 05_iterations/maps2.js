// for in loop

// NOTE: we can also use break, continue statements here.

// SYNTAX: 
// for (const key in object) {
    
// }

const myObject={
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for(const key in myObject){
    console.log(myObject.key)
}


console.log("**********************************************************")

// using for in loop for arrays

const programming = ['js','rb','py','java','cpp']

for(const language in programming){
    console.log(language)   //for in loop keys return kar raha hai. agar iski jgh for of loop use krte to array ke elements print hote.
}



console.log("**********************************************************")

const myMap = new Map()

myMap.set("IN","India");
myMap.set("USA","United States of Amrica")
myMap.set("Fr","France")
myMap.set("IN","India");

for(const key in myMap){
    console.log(key)  // nothing will be printed on the screen
}
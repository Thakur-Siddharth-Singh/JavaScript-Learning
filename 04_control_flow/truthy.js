const userEmail = "Siddharth";

if(userEmail){
    console.log("Got user email");
}

else{
    console.log("Don't have user email");
}



// FALSY VALUES => false, 0, -0, BigInt 0n, "", null, undefined, NaN

// TRUTHY VALUES (values which are not falsy are truthy) => "0", 'false', [], " ", {}, function(){}, 


let arr = []

if(arr.length === 0){
    console.log("Array is empty");
}

const obj = {}

if(Object.keys(obj).length===0){
    console.log("Object is empty");
}




//  NULLISH COALESCING OPERATOR (??): null undefined

// Agar first value null ya undefined ho gai to uski next value variable ko assign ho jayegi.

let val1,val2,val3,val4;
val1 = 5 ?? 10 
val2 = null ?? 10
val3 = undefined ?? 10
val4 = undefined ?? null ?? 23

console.log([val1,val2,val3,val4])



console.log("**************************************************************************")

// TERNARY OPERATOR

// SYNTAX: condition ? true: fslse

const iceTeaPrice = 100
iceTeaPrice >= 80 ? console.log("More than 80") : console.log("Less than 80")

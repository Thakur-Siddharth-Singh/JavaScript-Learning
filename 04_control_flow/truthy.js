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




//  NULLISH COALESCING OPERATOR
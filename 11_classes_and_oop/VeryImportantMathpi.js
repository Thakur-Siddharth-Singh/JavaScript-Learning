// Humlog kisi constant ki value change nahi kar sakte hain.
// Agar hum PI jaise constant ki value change karne ki koshis karein to hum nahi kar sakte hain.

// Jaise neeche clearly show ho raha hai ki pi ki value na to writable hai na to configurable hai. Wo hardcoded 3.14159 hai...
// {
//   value: 3.141592653589793,
//   writable: false,
//   enumerable: false,
//   configurable: false
// }



const descriptor = Object.getOwnPropertyDescriptor(Math,"PI");
console.log(descriptor)
console.log(Math.PI);
Math.PI = 5;
console.log(Math.PI);


// const myNewObject = Object.create(null)

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,
    orderChai: function(){
        console.log("Code fatt gaya");
    }
}


console.log(Object.getOwnPropertyDescriptor(chai));
console.log(Object.getOwnPropertyDescriptor(chai,"name"));

Object.defineProperty(chai,'name',{
    writable: false,
    enumerable: false,
    configurable: true
})
// console.log(Object.getOwnPropertyDescriptor(chai,"name"));





// Below code will give error because objects are iterable or non iterable depending upon some factors.
// /In this case chai is not iterable.

// for(let [key,value] of chai){
//     console.log(`${key}: ${value}`);
// }





for(let [key,value] of Object.entries(chai)){
     console.log(`${key}: ${value}`);
    //  lekin isme code fat bhi sakta hai. Agar object ki koi value function ho jayegi to 
    // orderChai: function(){
    //     console.log("Code fatt gaya");
    // }
    // Aisa kuch output milega.
}




for(let [key,value] of Object.entries(chai)){
    if(typeof value !== 'function'){
        console.log(`${key}: ${value}`);
        // Kyuki 'nam' enumerable nahi hai  to wo loop se access nahi ho payega.
    }
}

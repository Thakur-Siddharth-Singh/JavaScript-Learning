// singleton  : object.create


//  object literals

const mySym = Symbol("Key1")
const mySym2 = Symbol("Key2")

const JsUser = {
    name: "Siddharth",    //By default system key ko string consider karta hai to actually name =>  "name"  hota hai.
    "full name": "SIddharth Singh",
    mySym: "myKey1",
    [mySym2]: "myKey2",
    age: 18,
    location: "jaipur",
    email: "siddharth@gooogle.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday","Saturday"]
}

console.log(JsUser.name)
console.log(JsUser["name"])

// PROBLEM => Agar full name access krna ho to dot operator se access nahi kr sakte is situation mein. Isliye square braces use krte hai.

console.log(JsUser["full name"])

console.log(JsUser["mySym"])   // isme key string type ki hai agar symbol form me chahiye to square brackets ke andar key likhni padegi.

console.log(JsUser[mySym2]="Hello")
console.log(JsUser[mySym2])

// Object.freeze(JsUser)  //aisa karne se object ki sari values freeze ho gai aur ab change karne par change nahi hongi 
                       // (agar change krenge to error bhi nahi ayega).

console.log(JsUser)



console.log("---------------------------1---------------------------")

JsUser.greeting = function(){
    console.log("Hello JS user");
}


console.log("---------------------------2---------------------------")
// console.log(JsUser)

JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);    // Here "." operator is used to refer to same object.
}

console.log(JsUser.greeting);
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo); 
console.log(JsUser.greetingTwo()); 
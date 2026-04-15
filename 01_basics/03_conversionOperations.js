let score = 33

let scores = "22";

console.log(typeof score);

console.log(typeof(scores))

let valueNumber = Number(scores);

console.log(typeof valueNumber);


let val = "22abc";

let numVal = Number(val);
console.log(typeof numVal);
console.log(typeof numVal,numVal);


let isLoggedIn = 1;

let booleanIsLoggedIn = Boolean(isLoggedIn);




let someNumber = 55;

let stringNumber = String(someNumber);

console.table([score,scores,valueNumber,val,numVal,booleanIsLoggedIn,stringNumber,typeof stringNumber]);



/* --------------------------------------------------------------------------- */


//Operations on data types

let str1 = "hello";
let str2 = " Siddharth";

let str3 = str1 + str2;
console.table([str3,  "1"+2  ,  1+"2"  ,  "1"+"2"  ,  "1"+2+2  ,  1+2+"2"  ,  "1" + (2+2)]);


// Logic of above output => Agar string first aayega to sab string me convert ho jayega baad me addition hoga.
//  lekin agar string baad me ayegi to pehle values par operations perform honge uske baad string me convert hoga.

console.table([Number(null),Number(undefined)]);


console.table([String(false),String(1),String(undefined),String(null)]);

console.table([Boolean(" "),Boolean("ABC"),Boolean(1)]);
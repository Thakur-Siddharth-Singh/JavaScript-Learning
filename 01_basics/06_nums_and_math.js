const score = 100
console.log(score);

const balance = new Number(50.0059);
console.log(balance);

console.log(balance.toString())
console.log(balance.toString().length)

// Whenever making website like e commerce always use toFixed(num) to represent any value upto "num" decimal places.

console.log(balance.toFixed(2));

const otherNumber = 23.89667

console.log(otherNumber.toPrecision(3));

const hundreds = 1000000
console.log(hundreds.toLocaleString('en-in'))





/* --------------------------------- MATHS ----------------------------------*/

// console.log(Math);
// console.table([Math.abs(-4),Math.round(4.6),Math.ceil(4,2),Math.floor(4.9),Math.min(4,3,6,8),Math.max(4,3,6,8)]);


console.log(Math.floor(Math.random()));  //RAndome values between 0-1

console.log(Math.floor(Math.random()*10)+1)

const min = 10;
const max = 20;

console.log(Math.floor(Math.random()*(max-min+1))+min)


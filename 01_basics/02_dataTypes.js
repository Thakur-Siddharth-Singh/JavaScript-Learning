"use strict"; // treat all js code as newer version


// Number in JS are of 64 bits
// First bit => sign bit
// next 11 bits exponent
// last 52 bits mantissa

// Example => 1.0100111110011001010010 X 2^12 then here 12 is exponent and "0100111110011001010010" is mantissa


// Representation => 
// Add exponent bias in exponent. Exponent bias = 2^(11-1) -1 (for double precision) and Exponent Bias = 2^(8-1)-1 (for single precision)
// Here, for exponent 5 => Actual exponent = 5 + 1023 = 1028
// 1.0100111110011001010010 X 2^12 = 0 10000000101 0100111110011001010010000000000000000000000000000000
// Agar ye format use na krte aur numbers ko as it is bianry mein store karte to decimal wale numbers store na kar pate.


// number => 2^53 
// max number => -(2^53-1) to (2^53-1) 
// Range  2^52-1 nahi 2^53-1 hogi kyuki sign bit bhi by default 1 hai.

console.log(typeof undefined);  // undefined
console.log(typeof null);       // object

console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);



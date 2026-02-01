const name = "Siddharth";
const repoCount = 50;

// console.log(name + repoCount);      

// NOTE: this way of string concatenation is not wrong but is outdated.

// NEW TECHNIQUE : String interpolation (using back tick `)

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String("Siddharth")

// Accessing prototype
console.log(gameName.__proto__)

console.log(gameName.toUpperCase());

console.log(gameName.indexOf('d'))

const newString = gameName.substring(0,2);  //End index is excluded

console.log(newString)


const anotherString = gameName.slice(-5,7);   // slice me hum negative values de sakte hain.
//  lekin substring me agar negative values denge to wo bydefault zero consider hongi

console.log(anotherString)


// TRIM : used to trim whitespaces from start or end (strimStart(),trimEnd(),trim())

const oneString = "   Shivansh   ";

const twoString = oneString.trim();

console.table([oneString,twoString]);

// REPLACE : stringName.replace(search,replace)

const myName = "Per1son120Hu1man";

console.log(myName.replace("Human","Person"));


// INCLUDES: To check whether a subString is a part of given string or not.
// syntax: stringName.includes() => returns true or false

console.log(myName.includes('human'))



// Split the given string on the basis of separator

console.log(myName.split('1'));
















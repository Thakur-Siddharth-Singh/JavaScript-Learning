const marvel_heros = ["thor","Ironman","spiderman"];
const dc_heros = ["superman","flash","batman"];

// marvel_heros.push(dc_heros)  //Isse dono arrays combine nahi honge balki dec_heros array as single element(arary) marvel_heros heros me push ho jayega.
// console.log(marvel_heros);
// console.log(marvel_heros[3])
// console.log(marvel_heros[3][1][2])


// concat: Combines two or more arrays. 
// This method returns a new array without modifying any existing arrays.

console.log("----------------1-----------------")

console.log(marvel_heros.concat(dc_heros))   //************ 

console.log("----------------2---------------------")

const allHeros = marvel_heros.concat(dc_heros);
console.log(allHeros)


console.log("------------------3-------------------")


// spread operator : 
const all_new_heros = [...marvel_heros, ...dc_heros]
console.log(all_new_heros)

 console.log("-----------------4--------------------")


const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]


// FLAT:
// flat => Returns a new array with all sub-array elements concatenated into it recursively up to the specified depth.
const real_another_array = another_array.flat(Infinity)  //Although it is not good practice to pass Infinity as parameter but we can use it if we don't know the depth.

console.log(real_another_array);

console.log("-----------------5--------------------")

console.log(Array.isArray("Siddharth"))   
console.log(Array.from("Siddharth"))     // from: Creates an array from an iterable object.
console.log(Array.from({name: "Siddharth"}))   //Interesting (batana padega ki keys ka array banana hai ya values ka array banana hai .
//  agar nahi bana payega to empty array return hoga.)

console.log("-----------------6--------------------")

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3));   // of: Returns a new array from a set of elements.


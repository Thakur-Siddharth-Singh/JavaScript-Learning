// Arrays :

// Porperties of array 
// => Arrays in java script are resizable
// => Arrays hetrogenous elements bhi contain kar sakte hain.
// => Arrays in JS follows zero based indexing.
// => Copy array opration creates shallow copyes. (copies contain same reference points.
//  i.e. any changes applied to copy are reflected in original one).
// =>Elements of array can also be accessed through indexing.


const myArr = [0,1,2,3,4,5];  
console.log(myArr);
console.log(typeof myArr);

const myHeroes = ["mySelf","me"];
console.log(myHeroes)

const myArr2 = new Array(1,2,3,4);
console.log(myArr2)



// Array methods

myArr.push(6)

myArr.push(7)

myArr.pop()

myArr.unshift(8)  //It adds value at first position.
//  Generally ye avoid krte hai kyuki isse computer ko baaki ki sari values ko shift krna padta hai.
let val = myArr.shift() //Removes the first element from an array and returns it.
//  If the array is empty, undefined is returned and the array is not modified.

console.log(myArr)


console.log(myArr.includes(9));  // Determines whether a given element exists in a given array and returs true or false

console.log(myArr.indexOf("ewe"));  // Returns the index of given element. -1 if element does not exists.

const newArr = myArr.join()  //Adds all the elements of an array into a string, separated by the specified separator string.

console.log(newArr)
console.log(typeof newArr)








// slicee, splice


// SLICE :
// => slice returns section of array 
// Syntax : arrObj.slice(start,end);      : start index included while last is excluded.

// SPLICE :
// =>splice returns section of array.
// Syntax : arrObj.splice(start,end);   :both starting and ending index is included.
//  The spliced portion removes that portion from original array.



console.log("A ",myArr)

const myn1 = myArr.slice(1,3);
console.log(myn1);
console.log("B ",myArr);


const myn2 = myArr.splice(1,3);
console.log("C ",myArr)
console.log(myn2)






// REDUCE

// reduce() in JavaScript – Definition
// reduce() is an array method that executes a reducer function on each element of the array and returns a single accumulated value.
// It is mainly used to:
// Sum numbers
// Multiply numbers
// Flatten arrays
// Count occurrences
// Transform arrays into objects
// Perform complex aggregations 


// IMPORTANT RULE

// If you don't provide initialValue:
// The first element becomes the accumulator
// Loop starts from second element



// ********************************************** BASIC SYNTAX: *********************************************

// arrayObject.reduce( () => (),0 )
// here, 0 represents initial value (or initial sum)


const array1 = [1,2,3,4];

// 0+1+2+3+4

const initialValue = 0;

const sumWithInitial = array1.reduce( (accumulator, currentValue) => accumulator + currentValue, initialValue );

console.log(sumWithInitial);
console.log(array1)


console.log("**********************************************************************************")

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "python course",
        price: 999
    },
    {
        itemName: "mobile development course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    }
]

shoppingAmount = shoppingCart.reduce( (acc,item) => (acc + item.price),0 )

console.log(shoppingAmount)

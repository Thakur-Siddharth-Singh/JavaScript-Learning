// JavaScript Promises make handling asynchronous operations like API calls, 
// file loading, or time delays easier.

// Think of a Promise as a placeholder for a value that will be available in the future. It can be in one of three states

// Pending: The task is in the initial state.
// Fulfilled: The task was completed successfully, and the result is available.
// Rejected: The task failed, and an error is provided.

const promiseOne = new Promise(function(resolve,reject){
    // Do an async task
    // DB calls, cryptography, netword
    setTimeout(function(){
        console.log("Async task is completed.")
        resolve()  // agar resolve method ko call nahi karenge promise ".then" se connect nahi hoga aur "Promise consumed" wali line print nahi hogi.
    },1000)
});


// .then() is somehow related(or connected) to resolve.
promiseOne.then(function(){
    console.log("Promise Consumed");
})


// USING PROMISE WITHOUT STORING IT IN VARIABLE.


new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve();
    },1000)
}).then(function(){
    console.log("Async 2  resolved.")
})










console.log("-------------------------------------------------------------")
// GETTING RESPONSE FROM PROMISE.


const promiseThree = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username: "Siddharth", email: "chai@example.com"})
    },1000)
})

promiseThree.then(function(user){
    console.log(user);
})






console.log("-------------------------------------------------------------")
// USINNG REJECT
// CONCEPT OF CHAINING (VERY USEFULL CONCEPT FOR DATABASE CONNECTION)

const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username: "Siddharth", password: 1234})
        }
        else{
            reject('ERROR: Something went wrong');
        }
    },1000)
})






promiseFour
.then((user) => {
    console.log(user);
    return user.username;
}).then( (username) =>{
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally( () => {
    console.log("The promise is either resolved or rejected.")
})






console.log("-------------------------------------------------------------")

// CENCEPT OF ASYNC AND AWAIT. 

// Async/Await in JavaScript allows you to write asynchronous code in a clean, 
// synchronous-like manner, making it easier to read, understand, and maintain while working with promises.

// async functions always return a Promise.
// await pauses execution until the Promise is resolved or rejected.
// Improves readability compared to .then() and .catch() chaining.
// Makes error handling simpler using try...catch.
// Ideal for managing complex asynchronous flows in a structured way.


const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username: "javaScript", password: 1234})
        }
        else{
            reject('ERROR: Something went wrong  second');
        }
    },1000)


})



async function consumePromiseFive(){
    try{
        const response = await promiseFive;
        console.log(response);
    }
    catch (error){
        console.log(error);
    }
}

consumePromiseFive();


// async function getAllUsers(){
//     try{
//         const response = await fetch('https://randomuser.me/api/')
//         // console.log(response)
//         const data = await response.json();
//         console.log(data,"here")
//     } catch(error){
//         console.log("E: ",error)
//     }
// }

// getAllUsers();




// WRITING ABOVE SAME FUNCTION USING .then .catch FORMAT



// fetch returns promise => matlab wo resolve bhi ho sakta hai aur reject bhi ho sakta hai.

fetch('https://randomuser.me/api/')
.then(function(response){
    return response.json();
}).then( (data) => {
    console.log(data);
})
.catch(function(error){
    console.log(error)
})
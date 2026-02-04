// DATES

let myDate = new Date()
console.log(myDate);
console.log(myDate.toString())
console.log(myDate.toDateString())
console.log(myDate.toISOString())
console.log(myDate.toJSON())
console.log(myDate.toLocaleString())
console.log(myDate.toLocaleDateString())
console.log(typeof myDate)

let myCreatedDate = new Date(2023,11,23)    //JS me months 0 se start hote hain.
console.log(myCreatedDate.toDateString())

// let myNewDate = new Date("2023,01,24")  //Agar single digit likhte hai to month 0 se start hota hai.
// // lekin agar double digit me likhte hain to months doublt digit se start hota hai.
// console.log(myNewDate);


let myNewDate2 = new Date("01-23-2023");
console.log(myNewDate2.toDateString());



// We can also use time stamps jaise kisi contest me dekhna ho ki kisne sabse pehle answer diya...

let myTimeStamp = Date.now()
console.log(myTimeStamp)  //Iska output bada sa number ayega (miliseconds from 1st jan 1970)
console.log(myCreatedDate.getTime());   //isse created date mmili seconds me convert ho jayegi.

console.log(Date.now());  //It'll give present date in miliseconds

console.log(Math.floor(Date.now()/1000));    // Isse value seconds me a jayegi


let newDate = new Date();
console.log(newDate.getMonth()+1);   // Ye methods tab kaam ate hain jab humein kewal month, hour, day, etc pata karna ho puri date nahi.
console.log(newDate.getDay()); 




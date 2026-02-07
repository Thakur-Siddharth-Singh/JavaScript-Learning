// const ezaenueUser = new Object();

const ezaenueUser={}

ezaenueUser.id = "123abs";
ezaenueUser.name = "Siddharth ";
ezaenueUser.isLoggedIn = false;

const regularUser = {
    email: "myMail@gmail.com",
    fullName: {
        firstName: "Siddharth",
        lastName: "Singh"
    }
}

// console.log(ezaenueUser)



// console.log(regularUser["fullName"]["lastName"])

const obj1 = {1: 'a',2:'b'};
const obj2 = {3: 'a',4:'b'};

const obj3 = {obj1, obj2};
console.log(obj3)

console.log("--------------------------------1-------------------------")

const obj4 = Object.assign(obj1, obj2)      //Copy the values of all of the enumerable own properties from 
                                               // one or more source objects to a target object. Returns the target object.
                                               // Here obj1 will act as target and obj2 will act as source.

console.log(obj4)

console.log("--------------------------------2-------------------------")

const obj5 = Object.assign({},obj1, obj2)     // "{}" empty object isliye lete hain jisse multiple number of sources se vale empty object me save ho sake
                                              //  (good practice not necessary.)
console.log(obj5)

console.log(obj4==obj1)     // it returns true

console.log("--------------------------------3-------------------------")

// We can also use spread operator. (MOST PREFERRED)

obj6 = {...obj1,...obj2}
console.log(obj6)


console.log("--------------------------------4-------------------------")

console.log(Object.keys(ezaenueUser))    
console.log(Object.values(ezaenueUser))    // It's advantage is that both of them return array whose data can be accessed using loop.
console.log(Object.entries(ezaenueUser))    

// We can also check whether if an object contains that value which we are trying to access or not.

console.log(ezaenueUser.hasOwnProperty('isLoggedIn'))

console.log("------------------------1----------------------")



//------------------------CONCEPT OF DESTRUCTURING-----------------------


const course = {
    courseName: "JS in hindi",
    price: "999",
    courseInstructor: "Hitesh"
};

// course.courseInstructor    // This takes more time (we have to type same line again and again to fetch same value)


const {courseInstructor} = course;   // Ab agar kabhi bhi course instructor chahiye to pura course.
                                     // courseInstructor pura nahi likhna padega sirf courseInstructor likh kar kaam ho jayega.

console.log(course.courseInstructor)   // -----(1)
console.log(courseInstructor)          // -----(2)    

// Both (1) and (2) will give same output. 

// If we think it's also non convenient to type courseInstructor again and again then we can also give name to it according to our convenience.

console.log("------------------------2----------------------")


const {courseInstructor: instructor} = course;

console.log(instructor)



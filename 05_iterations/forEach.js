const coding = ["js",'ruby','java','python','cpp']


// forEach is a higher order funtion which accepts another function as an argument.

// argument mein function  likhne ke liye syntax : function name() {}  (bas name hata dena hota hai)

coding.forEach( function (val) {
    console.log(val)
})



console.log("********************************************************")

// using arrow funtion as an argument 

const newArr = [5,4,3,2,1];

newArr.forEach( (value) => {
    console.log(value)
})


// using predefined funtions in argument



console.log("********************************************************")



function printMe(item){
    console.log(item)
}

newArr.forEach(printMe)

// NOTE: funtion ka reference dena hai usko execute nahi krna hai :

//  newArr.forEach(printMe())  (wrong syntax)

const myCoding = [
    {
        languageName: 'java',
        languageFileName: 'js'
    },
    {
        languageName: 'java',
        languageFileName: 'java'
    },
    {
        languageName: 'python',
        languageFileName: 'py'
    },
]

myCoding.forEach((item)=>{
    console.log(item.languageName)
})
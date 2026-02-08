// /IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)

// Sometimes we need some functions to be execuuted immediately after function definition and also we don't want global variables to pollute function variables
//  int that case we use iife(immediately invoked function expression)    
// need of iife : 1=> to immediately execute funtion. 2=> to avoid global scope pollution. 

// HOW TO DECLARE IIFE 
// enclose entire function withing parentheses 
// Then to execute that function just write "()"
// NOTE: don't write any expression between function definition and it's call statement otherwise it'ii give error.





// DECLARATION OF NAMED IIFE    


(function chai(){
    console.log(`DB CONNECTED`);
})
// console.log("Hello")
();        //Here we need to write semicolon otherwise we'll get error if we write any other iife. becose js ko pata nahi chalega ki function execute karne ke
          //  context end kahan pr karna hai.  

// IIFE AS ARROW FUNTION

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`)
} ) ('Siddharth')



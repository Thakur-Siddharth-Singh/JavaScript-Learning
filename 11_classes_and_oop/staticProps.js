class User{
    constructor(username){
        this.username = username;
    }
    logMe(){
        console.log(`Username: ${this.username}`);
    }

    static createId(){   //static isliye use hua q ki kai baar humein aise methods banane ki zarurat hoti hai jinka access hr us object ko nahi dena chahte jo ki is class se instantiate hua hai.
        return `123`;
    }

}

const siddharth = new User("siddharth");
// console.log(siddharth.createId());

class Teacher extends User{
    constructor(username,email){ //order of arguments is not improtant.
        super(username);
        this.email = email;
    }
}

const iphone = new Teacher("iphone","iphone@123");
iphone.logMe()
console.log(iphone.createId());
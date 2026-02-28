    // Imagine a situation in which we want some value to protect. for example we want to deny the access to print password on the console or print encrypted password.


class Users{
    constructor(email,password){
        this.email = email;
        this.password = password;
    }


    get email(){
        return this._email.toUpperCase();
    }

    set email(value){
        this._email = value;
    }



    // agar constructor, setter ek sath use karenge to call stack full ho jayega. kyuki constructor bhi value set kar raha hi.
    // Is situation se bachne ke liye hum parameter ka naam change kr dete hai (apne case mein humne _ use kiya hai)

    get password(){
        return `${this._password.toUpperCase()}abc121212`;
    }

    set password(value){
        this._password = value;
    }

}

const siddharth = new Users("example",'12a');
console.log(siddharth.email);
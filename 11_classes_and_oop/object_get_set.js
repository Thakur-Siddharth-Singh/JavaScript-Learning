const User = {
    _email: 'example@gmail.com',
    _password: 'abc',

    get email(){
        return this._email.toUpperCase();
    },

    set email(value){
        this._email = value;
    }
}



// Creates an object that has the specified prototype or that has null prototype.
const tea = Object.create(User);
console.log(tea.email);
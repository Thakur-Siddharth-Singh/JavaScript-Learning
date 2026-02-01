let myYoutubename = "Siddharth";

let anotherName = myYoutubename;

anotherName = "Shivansh";

console.table([myYoutubename,anotherName]);

let userOne = {
    email: "user@google.com",
    upi:"user@upi"
};

let userTwo = userOne;


userTwo.email = "person@google.com";

console.table([userOne,userTwo]);
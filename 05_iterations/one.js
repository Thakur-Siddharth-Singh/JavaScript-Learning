// for loop

// for(let i=1; i<=10; i++){
//     let one = console.log(i);
// }


let myArray = ["flash", "batman", "superman"]

for(let index=0; index< myArray.length; index++){
    const element = myArray[index];
    console.log(element)

}


// break and continue statements

for(let i=1; i<=10; i++){

    if(i==5) break;
    let one = console.log(i);
}

for(let j=1; j<=10; j++){

    if(j==5) continue;
    let one = console.log(j);
}


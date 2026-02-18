const clock = document.getElementById('clock')
// const clock = document.querySelector('#clock')


setInterval(function(){
    let date = new Date();
    console.log(date.toLocaleTimeString());
    //isse sirf console par output ayega lekin humein to document update karna hai
    clock.innerHTML = date.toLocaleTimeString();

},1000)  /* 1000 shows time in mili seconds */ 


// Set interval is used to execute any operation again and again after certain interval of time.
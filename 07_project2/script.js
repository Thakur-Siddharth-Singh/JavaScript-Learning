const form = document.querySelector('form')


// const height = parseInt(document.querySelector('#height').value)
// const weight = parseInt(document.querySelector('#weight').value)

// agar eventListener ke pehle hi value lene ki koshis karenge to variables me empty value a jayegi.


form.addEventListener('submit',function(e){
    e.preventDefault()
    
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')

    // parseInt isliye kiya kyuki form me jo bhi value ati hai wo as a string aati hai.

    if(height === '' || height<0 || isNaN(height)){
        results.innerHTML = `Please give a valid height ${height}`
    }
    else if(weight === '' || weight<0 || isNaN(weight)){
        results.innerHTML = `Please give a valid weight ${weight}`
    }

    else{
        const bmi = (weight/((height*height)/10000)).toFixed(2)
        // show the result

        if(bmi<18.6){
            results.innerHTML = `<span>Your bmi is ${bmi} (Under Weight)</span>`
        }

        else if(bmi>=18.6 && bmi<24.9){
            results.innerHTML = `<span>Your bmi is ${bmi} (Normal Range),/span>`
        }

        else{
            results.innerHTML = `<span>Your bmi is ${bmi} (Overweight)</span>`
        }


    }





   


})
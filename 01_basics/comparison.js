console.table([2>1 , 2>=1 , 2<1 , 2==1 , 2!=1 , "2">1 , "02">1,
     null>0, null== 0,  null >=0,  null<=0,  
     undefined>0,  undefined>=0,  undefined==0]);

// NOTE:  comparison operators (>,<,>=,<=) converts null to 0 that's why it gives true when compared with zero.

// Strict Check "==="

console.table(["2"==2,"2"===2])


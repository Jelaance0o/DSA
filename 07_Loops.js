let prompt = require("prompt-sync")()

// let n = Number(prompt("Enter a number "))

// for(let i = n ; i>=1; i--){
//     console.log(i);

// } 

// for (let i = 1 ; i<=10; i++ ){
    //     console.log(n + " * " + i + " = " + (i*n));
    
    // }
    
    // ----------- Sum up to n terms.
// sum = 0
// for(let i = 1 ; i <= n ;  i++){

//     sum = sum + i
    
// }
// console.log(sum)

//---------- Factorial of a number

// factorial = 1
// for(let i = 1 ; i <= n ;  i++){

//     factorial = factorial * i
    
// }
// console.log(factorial)

// Print the sum of all even & odd numbers in a range separately.

    // let a = Number(prompt("Enter first number "))
    // let b = Number(prompt("Enter second number "))

    // // a = 27 , b =20

    // if(a>b){
    //     let temp = a
    //     a = b
    //     b = temp
    // }
    // let evensum = 0 , oddsum = 0
    // for(let i = a ; i<=b ; i++){
    //     if(i%2 == 0) evensum += i
    //     else oddsum+=i
    // }
    // console.log(evensum);
    // console.log(oddsum);
    

// Print all the factors of a number.

let n = Number(prompt("Enter a number "))
    for(let i = 1; i <= n/2 ; i++){
        if(n%i == 0) console.log(i);
        
    }




// Check if the number is Prime or not.
// Write a program to take two inputs a, b & find the value of a
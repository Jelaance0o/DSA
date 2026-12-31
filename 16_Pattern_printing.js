let prompt = require("prompt-sync")()
let n = Number(prompt("Enter a number "))

for(let i = 1 ; i<=n ; i++){
    
    for(let j = 1 ; j<=n-i+1 ; j++){
        process.stdout.write("*")
    }
    console.log()
}

//outer loop is for row
//inner loop is for column
// run loop as n number for row
















//strong number//

// let copy = n
// let ans = 0

// while(n>0){
    //     let digit = n%10
    //     let fact = 1
    //     for(let i = 1 ; i <=digit; i++){
        //         fact = fact * i
//     }
//     ans = ans + fact
//     n= Math.floor(n/10)
// }
// console.log((copy===ans)?"Strong Number":"Not Strong Number")
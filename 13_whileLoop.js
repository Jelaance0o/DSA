// ISBM Number 
// • Length: It must be exactly 10 characters long (excluding hyphens or spaces).
// • Allowed Characters: The first 9 characters must be numerical digits (0–9). The 10th character (the check digit) can be a numerical digit (0–9) or the uppercase letter X, which represents the value 10.
let prompt = require("prompt-sync")();


// let copy = n 
// let sqr = n*n
// let count = 0 
// while(n>0){
//     count++
//     n = Math.floor(n/10)
// }
// console.log(count)
// if(sqr%Math.pow(10,count)===copy)console.log("Amstrong Number")
//     else console.log("Ja na bhai aa jata hai mu utha ke")



//Wrong Approch

// let orginal = num
// let rev = 0 
// let count = 0 
// let store = 0 
// while(num>0 && count < 2){
    
//     rev =  rev*10 + num%10
//     num = Math.floor(num/10)
//     store = rev
//     count++ 
// }
// rev = 0
// while(store > 0){
    //     rev = rev*10 + store%10
    //     store = Math.floor(store/10 )  
    // }
    
    // console.log((Math.sqrt(orginal)==rev)?"Yes":"No")
    
    
    
    
    // // 1234567890
    // let count = 0
    // let temp = num
    // while(num>0){
        //     count++
        //     num = Math.floor(num /10)
        // }
        // console.log(count)
        
        // if(count != 10){
            //  console.log("Invalid ISBN Number")
            // }
            // else{
                //     let ans = 0
                //     while(temp>0){
                    //         let store = temp%10
                    //         ans = ans + (store*count)
                    //         count--
                    
                    //         temp = Math.floor(temp/10)
                    //     }
                    //     console.log(ans % 11 == 0 ? "Valid ISBN Number" : "Invalid ISBN number"); 
                    // }
                    
let n = Number(prompt("Enter a number "))
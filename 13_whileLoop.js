// ISBM Number 
// • Length: It must be exactly 10 characters long (excluding hyphens or spaces).
// • Allowed Characters: The first 9 characters must be numerical digits (0–9). The 10th character (the check digit) can be a numerical digit (0–9) or the uppercase letter X, which represents the value 10.
let prompt = require("prompt-sync")();
let num = Number(prompt("Enter an 10 Digit ISBN Number "))
// 1234567890
let count = 0
let temp = num
while(num>0){
    count++
    num = Math.floor(num /10)
}
console.log(count)

if(count != 10){
 console.log("Invalid ISBN Number")
}
else{
    let ans = 0
    while(temp>0){
        let store = temp%10
        ans = ans + (store*count)
        count--

        temp = Math.floor(temp/10)
    }
    console.log(ans % 11 == 0 ? "Valid ISBN Number" : "Invalid ISBN number"); 
}
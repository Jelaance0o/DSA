let prompt = require('prompt-sync')();

// let day = Number(prompt("Enter Day Number: "))

// switch(day){
//     case 1 :
//     case 15: {
//         console.log("Monday") //Multiple case execution
//         break
//     }
//     case 2 :{
//         console.log("Tuesday")
//         break
//     }
//     case 3 :
//     case 20:{
//         console.log("Wednesday")
//         break
//     }
//     case 4 :{
//         console.log("Thursday")
//         break
//     }
//     case 5 :{
//         console.log("friday")
//         break
//     }
//     case 6 :{
//         console.log("Saturday")
//         break
//     }
//     case 7 :{
//         console.log("Sunday")
//         break
//     }
//     default: console.log("kuch bhi ni ");
    
// }

// let consonent = 0 , vowel = 0
// let s = prompt("Enter sentence")
// for(i=0; i<s.length ; i++){
//     let ch = s.charAt(i)
//     switch(ch){
//         case("a"):
//         case("e"):
//         case("i"):
//         case("o"):
//         case("u"): vowel ++
//         break

//         default: consonent++
//     }
// }
// console.log("consonent " + consonent);
// console.log("vowel " + vowel);

 console.log("Enter 1 for area of rectangle");
 console.log("Enter 2 for area of square");
 console.log("Enter 3 for area of circle");
 
 let n = Number(prompt("Enter number "))
 let area = null 
 const pi = 3.14
 
 switch(n){
     case 1 : {
        let l = Number(prompt("Enter lenght "))
        let b = Number(prompt("Enter breath "))
        
        console.log("Area of rectangle " + l * b);
        break    
    }
    case 2:{
        let s = Number(prompt("Enter side "))
        console.log("Area of square " + s * s);
        break
    }
    case 3:{
        let r = Number(prompt("Enter r "))
        console.log("Area of circle " + pi * (r * r));
        break
    }
    default: console.log("invalid input..!");
    
 }
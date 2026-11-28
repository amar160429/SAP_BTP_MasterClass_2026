// Variable Declaration using var, let and const

var name = "Hello All Welcome to BTP Master Class Training";

var name = "Can you print this?"

// console.log(name);

const key = 29;

// const key = 35;
// console.log(key);


// Data Types in JS
// 1. String = "Amarnath" 'Amarnath'
// 2. Number or Integer = 29, 454738
// 3. Boolean = true or false
// 4. Null
// 5. Undefined
// let ostring = '';
// let oFaith = undefined;


// Comparision Operator in JS

// =, ==, ===, !=

// = - used to assign a value to variable a = 10

// == - used to compare the values btw two variables and it will not takecare of datatype  x=10 == x="10"

// === - used to compare the values and it will takecare the datatypes of the two diff variables x=10 == x="10"

// != used to compare the variable values are equal or not.


let number1 = 30;

let number2 = 20;


// if statement and else statement

// if (number1 === number2) {
//     console.log("Both are in same datatype");
// } else {
//     console.log("Both number are in different datatype");
// }


if (number1 === number2) {
    // console.log("Both the numbers are equal");
} else if (number1 < number2) {
    // console.log("Num1 is less than Num2");
} else {
    // console.log("Both are identical");
}


// Switch with case Statement
let month = 5;

switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    default:
        console.log("No Months are Called");
}
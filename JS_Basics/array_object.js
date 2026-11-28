// Objects in JS

let Employee = {
    name: "Amarnath",
    age: 30,
    dept: "IT",
    designation: "Manager"
}

// console.log("The Employee " + Employee.name + " is a " + Employee.designation);


// Array in JS

// Array will start with zero(th) index

let fruits = ["Apple", "Banana", "Mango", "Lemon", "Guva"];


let arrayValues = fruits[4];

// console.log(fruits.indexOf("Mango"));

// for (let x = 0; x < fruits.length; x++) {
//     console.log(fruits[x]);
// }

// To add new values in array

// let oValue = "Orange";

// fruits.push(oValue);


// To add new element in array in a particular position - use splice method

fruits.splice(4, 0, "Orange");
console.log(fruits);


// Array of Objects

let Employees = [
    {
        name: "Amarnath",
        age: 30,
        dept: "IT",
        designation: "Manager"
    },
    {
        name: "Karthick",
        age: 36,
        dept: "IT",
        designation: "Manager"
    },
    {
        name: "Viktor",
        age: 40,
        dept: "Sales",
        designation: "Manager"
    },
    {
        name: "Swapna",
        age: 30,
        dept: "Marketing",
        designation: "AD"
    },
    {
        name: "Kathir",
        age: 37,
        dept: "HR",
        designation: "Manager"
    },
    {
        name: "Sowjanya",
        age: 45,
        dept: "OPS",
        designation: "Lead"
    }
]

console.log(Employees[3].name);
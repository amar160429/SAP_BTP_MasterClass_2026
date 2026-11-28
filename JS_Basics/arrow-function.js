// JS Arrow function
// An Arrow function is a easy way to write function in JS. It's of ES6 version
// It uses => (arrow) as a syntax
// Arrow functions are spatially useful for shorter, inline and callbacks.


// Syntax of Arrow function
// const <function_name> = (Param1, Param2,......Param n) => {
// function body
// }

// function addition (a, b) {
//     let c = a+b;
// }

const add = (a, b) => a + b;

// console.log(add(30, 40));



const greet = () => {
    return ("Hi How are you?");
}


// console.log(greet());



// Arrow function with array filter

const books = [
    {
        id: 1,
        title: "SAP BTP Guide",
        stock: 15,
        price: "40 USD"
    },
    {
        id: 2,
        title: "Node.js in Action",
        stock: 3,
        price: "35 USD"
    },
    {
        id: 3,
        title: "CDS Modeling",
        stock: 0,
        price: "50 USD"
    }
]

const availableBooks = books.filter(book => book.stock > 0);

const catalogView = books.map(book => ({
    ...book,
    status: book.stock > 5 ? "In Stock" : "Low Stock / Out of Stock"
}));

console.log(catalogView);
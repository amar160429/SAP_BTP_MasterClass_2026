// JS Functions

// Named Function

function greet (name) {
    return "Hello " + name + " Welcome to SAP Master Class";
}

// To call a JS function use the function name with round brackets
greet();

console.log(greet("Reshmi"));

// Anonymous Function


let multiply = function (x, y) {
    return {
        "The Return Value is " : x * y,
        "The X Value is ": x,
        "The Y Value is ": y
    }
}


console.log(multiply(5,10));
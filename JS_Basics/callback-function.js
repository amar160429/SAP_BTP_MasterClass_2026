// JS Callbacks
// A callback function in JS is also a function this passed as an argument to another function, and it will execute independently and return the values to called function

// Called function - parent function which will be passed as an argument
// Calling function - callback function which will execute independently and returns the response to called function or to a parent function

// Callback function or calling function
function greetings (name) {
    return "Hi " + name + '!';
}


// Called function
function userInput (name) {
    let oReturn = greetings(name);
    console.log(oReturn);
}

userInput("Amarnath");
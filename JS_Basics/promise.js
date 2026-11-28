// JS Promise
// JS Promise is an object that represents the eventual completion of async operation and its resulting values.
// The promises are used to handle async operations such as API execution, file reading from local system, or any delayed action
// Promise can be in a three state
// Pending: This a initial state, before the opertion completes
// Fulfilled: State represents execution completed successfully
// Rejected:State represents execution completed failed


const myPromise = new Promise((success, reject) => {
    let Success = false;

    if(Success) {
        success ('Operation is successful');
    } else {
        reject ('operation failed');
    }
});

myPromise.then(result => {
    console.log(result);
}).catch(error => {
    console.log(error);
});
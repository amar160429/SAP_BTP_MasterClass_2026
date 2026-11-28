// Async function is used to write async code that behaves like a sync manner
// It is an special type of function always return a promise.
// Async function will have await keyword inside the function to pause execution until a promise is resolved or rejected


async function fetchUserDetails () {
    let oPromise = new Promise ((resolve, reject) => {
        setTimeout( () => resolve (console.log("User data loaded")),
    10000);
    });

    let result = await oPromise;

    return result;
}

fetchUserDetails ();
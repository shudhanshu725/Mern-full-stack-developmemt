// Promise in JS

// A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

const myPromise = new Promise((resolve, reject) => {
    const success = false; // Simulating a successful operation
    if (success) {
        resolve("Operation completed successfully!");
    } else {
        reject("Operation failed!");
    }
});

// Handling the promise
myPromise
    .then((message) => {
        console.log(message); // Output: Operation completed successfully!
    }   )
    .catch((error) => {
        console.error(error);
    });
// Async/await in JS
// Async/await is a modern way to handle promise in js. the async keyword makes a function return promise while await pauses the execution of the async function and waits for the promise to resolve or reject.

// Example of async/await

async function getData() {       
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}
getData();
// Event Loop is a mechanism that allows JavaScript to perform non-blocking operations by offloading operations to the system kernel whenever possible.
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 2000);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
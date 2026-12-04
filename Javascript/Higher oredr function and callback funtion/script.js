// HOF 
const Greet =(Username, Task) =>{
    Task(Username);
}
const un = prompt("enter your name")
Greet("Shudhanshu", (un) => {
    console.log(`Hello ${un}`);
});

//Callback function
const processData = (data, callback) => {
    // Simulate some processing
    const result = data.map(item => item * 2);
    callback(result);
};

const myData = [1, 2, 3, 4, 5];
processData(myData, (processedData) => { //processData is a higher order function and the second argument is a callback function
    console.log(processedData);
});

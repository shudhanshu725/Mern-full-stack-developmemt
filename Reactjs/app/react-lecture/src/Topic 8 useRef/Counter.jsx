import {useRef, useState} from "react";

const  Counter = () => {
   //  const [count, setCount] = useState(0);

    const countRef = useRef(0); // useRef is a hook that returns a mutable ref object whose .current property is initialized to the passed argument (initialValue). The returned object will persist for the full lifetime of the component.

    console.log("Counter rendered");
   return (
    <>
     {/* <div>
        <h2>Counter: {count}</h2>
        <button onClick={()=> setCount(count + 1)}>Increment</button>
     </div> */}
     <div>
        <h2>Counter Ref: {countRef.current}</h2>
        <button onClick={()=> countRef.current = countRef.current + 1}>Increment Ref</button>
     </div>
     </>
   )}
   

export default Counter;
import { useState } from "react";
const Counter2 = () => {
  const [inc, setinc] = useState(0); // always call first in a component function. useState is a hook which is used to manage state in functional components. It returns an array with two elements: the current state value and a function to update that state value.
  console.log("Counter 2 rendered");
  return (
    <div>
      <h2>Counter 2: {inc}</h2>
      <button
        onClick={() => {
          setinc(inc + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
};

export default Counter2;

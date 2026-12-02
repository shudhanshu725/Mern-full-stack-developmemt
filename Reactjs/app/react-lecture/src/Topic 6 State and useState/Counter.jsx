import { useState } from "react";
const Counter = () => {
  const [inc, setinc] = useState(0); // always call first in a component function. useState is a hook which is used to manage state in functional components. It returns an array with two elements: the current state value and a function to update that state value.

  return (
    <div>
      <h2>Count: {inc}</h2>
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

export default Counter;

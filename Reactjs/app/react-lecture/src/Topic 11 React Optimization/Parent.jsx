import react from "react";
import {useState} from "react";
import Child1 from "./Child1";
import Child2 from "./Child2";

const Parent = () => {
  const [count, setCount] = useState(0);
    console.log("Parent Rendered");
  const name="Shudhanshu";

  return(
    <div>
      <h1>Parent Component</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <Child1 count={count} />
      <Child2 name={name} />
    </div>
  )
}

export default Parent;

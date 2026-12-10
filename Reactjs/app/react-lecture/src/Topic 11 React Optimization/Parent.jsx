import { useState } from "react";
import Child1 from "./Child1";
import Child2 from "./Child2";

function Parent() {
    const [count, setCount] = useState(0);
    return (
        <>
            <div>
                <h1>Count : {count}</h1>
                <button onClick={() => setCount(count + 1)}>Add</button>
            </div>

            <div>
                <Child1 count={count} />
                <Child2 />
            </div>
        </>
    );
}

export default Parent; 
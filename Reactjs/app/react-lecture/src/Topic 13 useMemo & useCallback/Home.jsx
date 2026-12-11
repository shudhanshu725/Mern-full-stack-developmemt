import React, { useState, useMemo, useCallback } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [age, setAge] = useState(20);

  // useMemo: Object ko cache karega
  const user = useMemo(() => {
    console.log("Object Created");

    return {
      name: "Rahul",
      age: age
    };
  }, [age]);

  // useCallback: Function ko cache karega
  const handleClick = useCallback(() => {
  let total = 0;

  // 1 se 10 lakh tak numbers ka sum
  for (let i = 1; i <= 1_000_000; i++) {
    total += i;
  }

  console.log("Total:", total);
}, []);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <h2>Name: {user.name}</h2>
      <h2>Age: {user.age}</h2>

      <button onClick={() => setAge(age + 1)}>
        Increase Age
      </button>

      <button onClick={handleClick}>Calculate Sum</button>
    </div>
  );
}

export default App;
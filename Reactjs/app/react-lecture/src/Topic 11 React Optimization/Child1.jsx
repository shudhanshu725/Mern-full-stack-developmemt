import React from 'react';
function Child1({ count }) {
    console.log("Child1 Rendered");
    return (
        <h2>Child 1: {count}</h2>
    )
}

export default React.memo(Child1);
// when we pass props to child component then it will re-render the child component when parent component re-render. To avoid this we can use React.memo() function. It will prevent the child component from re-rendering if the props are not changed.
// for non primitive data types like objects and arrays, we can use useMemo() hook to memoize the props and prevent unnecessary re-renders.
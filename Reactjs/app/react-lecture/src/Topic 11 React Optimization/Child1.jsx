import React from 'react';
function Child1() {
    console.log("Child1 Rendered");
    return (
        <h2>Child 1</h2>
    )
}

export default React.memo(Child1);
import React from 'react';
function Child2() {
    console.log("Child2 Rendered");
    return (
        <h2>Child 2</h2>
    )
}

export default React.memo(Child2);
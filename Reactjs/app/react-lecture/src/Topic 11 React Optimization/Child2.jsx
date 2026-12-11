import React from 'react';

const Child2 = React.memo(({ name }) => {
    console.log("Child2 Rendered");
    return (
        <h2>Child 2: {name}</h2>
    )
});



// function Child2({ objectValue }) {
//     console.log("Child2 Rendered");
//     return (
//         <h2>Child 2: {objectValue.name}</h2>
//     )
// }

export default Child2;
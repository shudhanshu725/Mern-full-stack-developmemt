
const Dialog = () => {
    const handleClick = () => {
        console.log("hello");
    };
    return (
        <div>
        <button onClick = { () => alert ("hello")}> Clicked</button>
        <button onChange = {handleClick}> Clicked</button>
        </div>
    )
}

export default Dialog;
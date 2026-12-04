import {useEffect } from "react";
const Login =() =>{
    useEffect(()=>{
        console.log("Login component mounted");
    },[])
    return(
        <div>
            <h2>Login</h2>
        </div>
    )
}

export default Login;
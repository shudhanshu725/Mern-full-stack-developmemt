import {useEffect } from "react";
const Dashboard =() =>{
    useEffect(()=>{
        console.log("Dashboard component mounted");
    },[]);
    return(
        <div>
            <h2>Dashboard</h2>
        </div>
    )
}

export default Dashboard;
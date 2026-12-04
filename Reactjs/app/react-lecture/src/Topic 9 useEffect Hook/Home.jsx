import {useState} from "react";
import Login from "./Login";
import Dashborad from "./Dashboard";
const Home =() =>{
    const [count, setCount] = useState(false);

    return (
        <div>
            <h2>Home </h2>
            <button onClick={() => setCount(!count)}>Toggle</button>
            {count ? <Dashborad /> : <Login />}
        </div>
    )
}

export default Home;
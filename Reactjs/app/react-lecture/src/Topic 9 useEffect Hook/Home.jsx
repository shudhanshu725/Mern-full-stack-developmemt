// import Login from "./Login";
// import Dashborad from "./Dashboard";
// const Home =() =>{
//     const [count, setCount] = useState(false);

//     return (
//         <div>
//             <h2>Home </h2>
//             <button onClick={() => setCount(!count)}>Toggle</button>
//             {count ? <Dashborad /> : <Login />}
//         </div>
//     )
// }

// export default Home;
import { useState, useEffect } from "react";

function Home() {
  const [count, setCount] = useState([]);

  //   useEffect(() => {
  //     document.title = `Count: ${count}`;
  //   }, [count]);
  useEffect(() => {
    const getData = async () => {
      const response = await fetch("https://dummyjson.com/todos");
      const data = await response.json();
      console.log(data);
      setCount(data.todos.length);
    }
    getData();
  }, []);
  if(count === 0){
    return <h1>Loading...</h1>
  }

  return (
    count.map(element => <h2>{element.todo}</h2>)
  );
}

export default Home;

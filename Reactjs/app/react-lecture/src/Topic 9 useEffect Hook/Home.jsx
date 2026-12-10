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
// import { useState, useEffect } from "react";

// function Home() {

//   const [todos, setTodos] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {

//     const getData = async () => {

//       try {

//         const response = await fetch(
//           "https://dummyjson.com/todos"
//         );

//         const data = await response.json();

//         console.log(data);

//         setTodos(data.todos);

//         setLoading(false);

//       } catch (error) {

//         console.log(error);
//         setLoading(false);

//       }

//     };

//     getData();

//   }, []);

//   if (loading) {
//     return <h1>Loading...</h1>;
//   }

//   return (
//     <div>
//       <h1>Todo List</h1>

//       {todos.map((element) => (
//         <h2 key={element.id}>
//           {element.todo}
//         </h2>
//       ))}

//     </div>
//   );
// }

// export default Home;


import { useState } from "react";

function Home() {

  const [todos, setTodos] = useState([]);

  const getData = async () => {

    const response = await fetch(
      "https://dummyjson.com/todos"
    );

    const data = await response.json();

    console.log(data);

    setTodos(data.todos);
  };

  return (
    <div>
      <h1>Todo List</h1>

      <button onClick={getData}>
        Get Todos
      </button>

      {todos.map((item) => (
        <h2 key={item.id}>
          {item.todo}
        </h2>
      ))}
    </div>
  );
}

export default Home;

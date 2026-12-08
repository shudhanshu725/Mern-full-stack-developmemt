import {useState, useEffect} from 'react';
function Products() {
    const [response, setResponse] = useState([]);

    useEffect(() => {
    const getData = async () => {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setResponse(data.products);
    };
    getData();
    }, []);

if (response.length === 0) {
    return <h1> Products Loading...</h1>
}
return (
   <div>{
    response.map((element) => <h2>{element.title}</h2>)
    }
   </div> 
);
}
export default Products;
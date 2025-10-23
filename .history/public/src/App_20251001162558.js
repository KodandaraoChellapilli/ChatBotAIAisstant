import { useState } from "react";
const [products, updateProducts] = useState([]);
//state variable proiducts length is greater than zero, how many products are there we need to reder pproductcard, if there is no length then we need to use no data or fetching

function App() {
  if (products.length == 0) {
    return <h1>Fetching Data</h1>;
  }
  return <h1>Product List</h1>;
}

export default App;

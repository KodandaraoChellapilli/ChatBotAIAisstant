import { useState } from "react";

//state variable proiducts length is greater than zero, how many products are there we need to reder pproductcard, if there is no length then we need to use no data or fetching

function App() {
  const [products, updateProducts] = useState([]);

  useEffect(() => {
    get;
  }, []);
  if (products.length == 0) {
    // it will only return or do when the length is zero
    return <h1>Fetching Data</h1>;
  }
  return <h1>Product List</h1>;
}

export default App;

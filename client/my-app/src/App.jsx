import { useEffect, useState } from "react";
import AddProduct from "./AddProduct";
import ProductList from "./ProductList";

function App() {
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    try {
      const res = await fetch("http://localhost:3000/api/products");
      const data = await res.json();

      setProducts(data.data || []);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>My Product App</h1>

      <AddProduct fetchProducts={fetchProducts} />
      <ProductList products={products} />
    </div>
  );
}

export default App;

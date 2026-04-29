import { useState } from "react";

function AddProduct({ fetchProducts }) {
  const [form, setForm] = useState({
    product_name: "",
    price: "",
    description: "",
    image: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/products/createProduct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      console.log(data);

      alert("Product Added ✅");

      setForm({
        product_name: "",
        price: "",
        description: "",
        image: ""
      });

      fetchProducts(); // refresh list

    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>

      <input
        name="product_name"
        value={form.product_name}
        onChange={handleChange}
        placeholder="Product Name"
      />

      <input
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <input
        name="image"
        value={form.image}
        onChange={handleChange}
        placeholder="Image URL"
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProduct;
function ProductList({ products }) {
  return (
    <div>
      <h2>Products</h2>

      {products.map((item) => (
        <div key={item._id}>
          <h3>{item.product_name}</h3>
          <p>₹{item.price}</p>
          <p>{item.description}</p>
          <img src={item.image} width="100" />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
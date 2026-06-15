function ProductCard(props) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h2>{props.name}</h2>
      <p>Price: {props.price}</p>
      <p>Category: {props.category}</p>

      {props.stock === 0 && (
        <p style={{ color: "red" }}>Out of Stock</p>
      )}
    </div>
  );
}

export default ProductCard;
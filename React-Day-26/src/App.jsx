import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 1200, category: "Electronics", stock: 5 },
    { id: 2, name: "Phone", price: 800, category: "Electronics", stock: 0 },
    { id: 3, name: "Shoes", price: 100, category: "Fashion", stock: 10 },
    { id: 4, name: "Watch", price: 200, category: "Accessories", stock: 0 },
    { id: 5, name: "Bag", price: 50, category: "Fashion", stock: 3 }
  ];

  return (
    <div>
      <h1>Product List</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          stock={product.stock}
        />
      ))}
    </div>
  );
}

export default App;
import { useState } from "react";
function App() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Headphone" },
    { id: 4, name: "Mouse" },
    { id: 5, name: "Keyboard" }
  ];
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    if (cart.length >= 10) {
      alert("Cart is full! Maximum 10 items allowed.");
      return;
    }
    setCart([...cart, product]);
  };
  const removeFromCart = (index) => {
    setCart(
      cart.filter((_, i) => i !== index)
    );
  };
  return (
    <div>
      <h1>Products</h1>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <button onClick={() => addToCart(product)}> Add to Cart</button>
        </div>
      ))}
      <h2>Cart ({cart.length}/10)</h2>
      {cart.map((item, index) => (
        <div key={index}>
          {item.name}
          <button onClick={() => removeFromCart(index)}> Remove</button>
        </div>
      ))}
    </div>
  );
}
export default App;
import { useState } from "react";

function App() {
  const [showSaleItemsOnly, setShowSaleItemsOnly] = useState(false);

  const items = [
    { name: "T-shirt", price: 19.99, onSale: true },
    { name: "Jeans", price: 49.99, onSale: false },
    { name: "Socks", price: 9.99, onSale: true },
    { name: "Hat", price: 14.99, onSale: false },
    { name: "Shoes", price: 59.99, onSale: true },
  ];

  const visibleItems = showSaleItemsOnly
    ? items.filter((item) => item.onSale)
    : items;

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "32px 20px" }}>
      <h1>Shopping Cart</h1>
      <button
        type="button"
        onClick={() =>
          setShowSaleItemsOnly((showingSaleItems) => !showingSaleItems)
        }
      >
        {showSaleItemsOnly ? "Show All Items" : "Show Sale Items Only"}
      </button>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {visibleItems.map((item) => (
          <li
            key={item.name}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "12px 0",
            }}
          >
            <span>{item.name}</span>
            <span>${item.price.toFixed(2)}</span>
            <span>{item.onSale ? "On Sale" : "Not on Sale"}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;

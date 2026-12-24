import { useState } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  function addToCart(item) {
    if (!item.available) return;
    setOrderConfirmation(null);

    setCart((prevCart) => {
      const existing = prevCart.find((entry) => entry.id === item.id);
      if (existing) {
        return prevCart.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  }

  function increaseQty(id) {
    setCart((prevCart) =>
      prevCart.map((entry) =>
        entry.id === id ? { ...entry, qty: entry.qty + 1 } : entry
      )
    );
  }

  function decreaseQty(id) {
    setCart((prevCart) =>
      prevCart
        .map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty - 1 } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((prevCart) => prevCart.filter((entry) => entry.id !== id));
  }

  function placeOrder({ name, pickupTime }) {
    setOrderConfirmation({ name, pickupTime });
    setCart([]);
  }

  const totalCount = cart.reduce((sum, entry) => sum + entry.qty, 0);

  return (
    <div className="app">
      <Navbar totalCount={totalCount} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu onAddToCart={addToCart} />} />
          <Route
            path="/menu/:id"
            element={<FoodDetail onAddToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onIncrease={increaseQty}
                onDecrease={decreaseQty}
                onRemove={removeItem}
                onPlaceOrder={placeOrder}
                orderConfirmation={orderConfirmation}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

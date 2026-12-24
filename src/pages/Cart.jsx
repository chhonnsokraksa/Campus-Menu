import { useState } from "react";
import { Link } from "react-router";

export default function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onPlaceOrder,
  orderConfirmation,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [errors, setErrors] = useState({});

  if (orderConfirmation) {
    return (
      <section>
        <h2>
          Thank you, {orderConfirmation.name}! Your order will be ready at{" "}
          {orderConfirmation.pickupTime}.
        </h2>
        <Link to="/menu">Order more items</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section>
        <p>Your cart is empty</p>
        <Link to="/menu">Go to Menu</Link>
      </section>
    );
  }

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    const digitsOnlyPhone = phone.trim();

    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^\d{9,10}$/.test(digitsOnlyPhone)) {
      nextErrors.phone = "Phone number must be 9 to 10 digits.";
    }
    if (!pickupTime) {
      nextErrors.pickupTime = "Please choose a pickup time.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onPlaceOrder({ name: name.trim(), pickupTime });
    setName("");
    setPhone("");
    setPickupTime("");
    setErrors({});
  }

  return (
    <section>
      <h1>Your Cart</h1>

      {cart.map((item) => {
        const subtotal = item.price * item.qty;
        return (
          <div key={item.id} className="cart-row">
            <div>
              <strong>{item.name}</strong> (${item.price.toFixed(2)} each)
              <div>Subtotal: ${subtotal.toFixed(2)}</div>
            </div>
            <div className="qty-controls">
              <button type="button" onClick={() => onDecrease(item.id)}>
                -
              </button>
              <span>{item.qty}</span>
              <button type="button" onClick={() => onIncrease(item.id)}>
                +
              </button>
              <button type="button" onClick={() => onRemove(item.id)}>
                Remove
              </button>
            </div>
          </div>
        );
      })}

      <h3>Total: ${totalPrice.toFixed(2)}</h3>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label>
            Name:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div>
          <label>
            Phone:
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div>
          <label>
            Pickup time:
            <select
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
            >
              <option value="">Select time</option>
              <option value="11:30">11:30</option>
              <option value="12:00">12:00</option>
              <option value="12:30">12:30</option>
            </select>
          </label>
          {errors.pickupTime && <p className="error">{errors.pickupTime}</p>}
        </div>

        <button type="submit">Place Order</button>
      </form>
    </section>
  );
}

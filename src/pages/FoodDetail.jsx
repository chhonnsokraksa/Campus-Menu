import { Link, useParams } from "react-router";
import { menu } from "../data/menu.js";

export default function FoodDetail({ onAddToCart }) {
  const { id } = useParams();
  const numericId = Number(id);
  const item = menu.find((entry) => entry.id === numericId);

  if (!item) {
    return (
      <section>
        <p>Item not found</p>
        <Link to="/menu">Back to Menu</Link>
      </section>
    );
  }

  return (
    <section>
      <div className="icon">{item.icon}</div>
      <h1>{item.name}</h1>
      <p>Category: {item.category}</p>
      <p>Price: ${item.price.toFixed(2)}</p>
      {!item.available && <span className="sold-out">Sold Out</span>}

      <div className="actions">
        <button
          type="button"
          disabled={!item.available}
          onClick={() => onAddToCart(item)}
        >
          Add to Cart
        </button>
        <Link to="/menu">Back to Menu</Link>
      </div>
    </section>
  );
}

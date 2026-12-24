import { Link } from "react-router";

export default function FoodCard({ item, onAddToCart }) {
  return (
    <div className="card">
      <div className="icon">{item.icon}</div>
      <h3>{item.name}</h3>
      <p>{item.category} — ${item.price.toFixed(2)}</p>

      {!item.available && <span className="sold-out">Sold Out</span>}

      <div className="actions">
        <Link to={`/menu/${item.id}`}>View details</Link>
        <button
          type="button"
          disabled={!item.available}
          onClick={() => onAddToCart(item)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

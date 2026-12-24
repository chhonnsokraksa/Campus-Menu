import { useState } from "react";
import { menu } from "../data/menu.js";
import FoodCard from "../components/FoodCard.jsx";

export default function Menu({ onAddToCart }) {
  const [search, setSearch] = useState("");

  const filtered = menu.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section>
      <h1>Menu</h1>
      <input
        type="text"
        placeholder="Search food or drink..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>No food found</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </section>
  );
}

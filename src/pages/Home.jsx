import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section>
      <h1>Welcome to Campus Café</h1>
      <p>Skip the lunch queue—browse the menu, build your cart, and order ahead.</p>
      <button type="button" onClick={() => navigate("/menu")}>
        Order Now
      </button>
    </section>
  );
}

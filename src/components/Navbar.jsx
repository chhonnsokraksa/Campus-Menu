import { NavLink } from "react-router";

export default function Navbar({ totalCount }) {
  return (
    <nav className="navbar">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
        Home
      </NavLink>
      <NavLink to="/menu" className={({ isActive }) => (isActive ? "active" : "")}>
        Menu
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
        Cart{totalCount > 0 && ` (${totalCount})`}
      </NavLink>
    </nav>
  );
}

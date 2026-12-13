import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { totalCount } = useCart();
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">Shelf</Link>
        <nav>
          <NavLink to="/">Products</NavLink>
          <NavLink to="/cart" className="cart-link">
            Cart
            <span className="badge" aria-label={`${totalCount} items in cart`}>{totalCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

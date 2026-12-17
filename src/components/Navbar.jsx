
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../CartSlice.jsx";

export default function Navbar() {
  const count = useSelector(selectCartCount);

  return (
    <nav className="navbar">
      <Link className="brand" to="/">
        Paradise Nursery
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>

        <Link className="cart-link" to="/cart">
          Cart <span className="cart-count">{count}</span>
        </Link>
      </div>
    </nav>
  );
}

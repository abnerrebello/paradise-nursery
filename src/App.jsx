
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import AboutUs from "./AboutUs.jsx";
import ProductList from "./ProductList.jsx";
import CartItem from "./CartItem.jsx";

function LandingPage() {
  return (
    <main className="landing">
      <div className="landing-overlay">
        <p className="eyebrow">A LITTLE MORE GREEN EVERY DAY</p>
        <h1>Paradise Nursery</h1>
        <p className="landing-copy">
          Bring home a little nature. Discover beautiful
          houseplants chosen to make your space feel alive.
        </p>
        <Link className="primary-button" to="/plants">
          Get Started
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <LandingPage />
              <AboutUs />
            </>
          }
        />

        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>

      <footer className="footer">
        © {new Date().getFullYear()} Paradise Nursery · Grow something beautiful.
      </footer>
    </>
  );
}

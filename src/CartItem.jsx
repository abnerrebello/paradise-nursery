
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotal
} from "./CartSlice.jsx";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <main className="page-shell cart-page">
      <header className="page-heading">
        <p className="eyebrow">YOUR GREEN PICKS</p>
        <h1>Shopping Cart</h1>
      </header>

      {items.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-icon">🪴</div>
          <h2>Your cart is waiting to bloom</h2>
          <p>You haven't added any plants yet.</p>
          <Link className="primary-button" to="/plants">
            Continue Shopping
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {items.map(item => (
              <article className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-product-info">
                  <h3>{item.name}</h3>
                  <p>Unit price: ${item.price.toFixed(2)}</p>

                  <p className="line-total">
                    Item total: ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                    >
                      +
                    </button>

                    <button
                      className="remove-button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-line">
              <span>
                Plants ({items.reduce((n, item) => n + item.quantity, 0)})
              </span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button
              className="checkout-button"
              onClick={() => window.alert("Checkout coming soon!")}
            >
              Checkout
            </button>

            <button
              className="clear-button"
              onClick={() => dispatch(clearCart())}
            >
              Clear cart
            </button>

            <Link className="continue-link" to="/plants">
              ← Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

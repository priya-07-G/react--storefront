import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, increase, decrease, removeItem, grandTotal } = useCart();

  if (cart.length === 0) {
    return (
      <section className="empty">
        <h1>Your cart is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <Link to="/" className="btn">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="cart-info">
              <h3>{item.title}</h3>
              <p>${item.price.toFixed(2)} each</p>
            </div>
            <div className="qty">
              <button onClick={() => decrease(item.id)} aria-label="Decrease quantity">−</button>
              <span>{item.quantity}</span>
              <button onClick={() => increase(item.id)} aria-label="Increase quantity">+</button>
            </div>
            <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            <button className="link-btn" onClick={() => removeItem(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="grand-total">Grand total: <strong>${grandTotal.toFixed(2)}</strong></p>
    </section>
  );
}

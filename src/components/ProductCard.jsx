import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, image, rating } = product;

  return (
    <article className="card">
      <Link to={`/product/${id}`} className="card-img">
        <img src={image} alt={title} loading="lazy" />
      </Link>
      <h3 className="card-title">{title}</h3>
      <p className="rating">★ {rating.rate} ({rating.count})</p>
      <div className="card-bottom">
        <strong>${price.toFixed(2)}</strong>
        <button onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}

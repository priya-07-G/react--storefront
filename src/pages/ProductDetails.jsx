import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { Loader, ErrorMessage } from "../components/Status.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load this product.");
        return res.text();
      })
      .then((text) => {
        if (!text) throw new Error("Product not found.");
        setProduct(JSON.parse(text));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="details">
      <Link to="/" className="back">← Back to products</Link>
      <div className="details-body">
        <img src={product.image} alt={product.title} />
        <div>
          <p className="category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="rating">★ {product.rating.rate} ({product.rating.count} reviews)</p>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}

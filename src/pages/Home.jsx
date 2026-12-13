import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { Loader, ErrorMessage } from "../components/Status.jsx";

const API = "https://fakestoreapi.com";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("none");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load categories once
  useEffect(() => {
    fetch(`${API}/products/categories`)
      .then((res) => res.json())
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // Load products whenever the category changes
  useEffect(() => {
    const url =
      category === "all"
        ? `${API}/products`
        : `${API}/products/category/${encodeURIComponent(category)}`;
    setLoading(true);
    setError("");
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load products.");
        return res.json();
      })
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  // Search + sort on the loaded list
  const visible = products
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0
    );

  return (
    <section>
      <h1>All products</h1>
      <div className="filters">
        <input
          type="search"
          placeholder="Search by title"
          aria-label="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Sort by price" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="none">Sort by price</option>
          <option value="low">Low to high</option>
          <option value="high">High to low</option>
        </select>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && visible.length === 0 && <p className="status">No products match your search.</p>}

      <div className="grid">
        {!loading && !error && visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}


import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(params.get("category") || "");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const query = new URLSearchParams();

    if (category) query.set("category", category);
    if (search.trim()) query.set("search", search.trim());

    setParams(category ? { category } : {}, { replace: true });

    setLoaded(false);
    setError("");

    getProducts(`?${query.toString()}`)
      .then(setProducts)
      .catch((e) =>
        setError(e.message || "Unable to load products.")
      )
      .finally(() => setLoaded(true));
  }, [category, search]);

  return (
    <main className="shop4 kt-shop">
      <section className="shop4-hero">
        <div
          className="shop4-hero-image parallax4"
          data-speed="0.12"
          style={{
            backgroundImage: "url('/5th.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="shop4-overlay" />

        <div className="shop4-hero-content reveal4">
          <span>THE KALPTREE STORE / SHOP ALL</span>

          <h1>
            Botanical goodness.
            <br />
            <em>Made for every day.</em>
          </h1>

          <p>
            Explore our range of nature-inspired powders and everyday
            wellness essentials.
          </p>
        </div>

        <div className="shop4-hero-bottom">
          <span>THE COLLECTION</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="shop4-content section4">
        <div className="shop4-toolbar">
          <div>
            <span className="eyebrow4 dark">
              <i /> CURATED WITH CARE
            </span>

            <h2>
              Shop <em>all products.</em>
            </h2>

            <p>
              {loaded
                ? `${products.length} pieces in the collection`
                : "Exploring the collection…"}
            </p>
          </div>

          <div className="shop4-controls">
            <label className="shop4-search">
              <Search size={17} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
              />
            </label>

            <label className="shop4-filter">
              <SlidersHorizontal size={16} />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All categories</option>

                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {error && <div className="notice">{error}</div>}

        {loaded && products.length > 0 && (
          <div className="product-grid4">
            {products.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
              />
            ))}
          </div>
        )}

        {loaded && !products.length && !error && (
          <div className="empty-collection4">
            <span>✳</span>

            <h3>
              Good things are
              <br />
              <em>on their way.</em>
            </h3>

            <p>
              There are no products to display right now.
              Published products will appear here automatically.
            </p>
          </div>
        )}

        {!loaded && (
          <div className="loading4">
            LOADING THE COLLECTION <span>✳</span>
          </div>
        )}
      </section>
    </main>
  );
}

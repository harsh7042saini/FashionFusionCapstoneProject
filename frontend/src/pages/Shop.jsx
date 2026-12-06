import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import API from "../services/api";
import "../styles/Shop.css";

function Shop({ initialCategory = "" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [previousInitialCategory, setPreviousInitialCategory] =
    useState(initialCategory);

  // Keep route/category changes synchronized without an effect.
  if (previousInitialCategory !== initialCategory) {
    setPreviousInitialCategory(initialCategory);
    setCategory(initialCategory);
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
  }

  // Products fetch
  const fetchProducts = async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const params = {
        category: filters.category ?? category,
        sort: filters.sort ?? sort,
      };

      const currentSearch = filters.search ?? search;
      const currentMin = filters.minPrice ?? minPrice;
      const currentMax = filters.maxPrice ?? maxPrice;

      if (currentSearch.trim()) {
        params.search = currentSearch.trim();
      }

      if (currentMin !== "") {
        params.minPrice = currentMin;
      }

      if (currentMax !== "") {
        params.maxPrice = currentMax;
      }

      const response = await API.get("/products", { params });

      setProducts(response.data.products || []);
    } catch (err) {
      console.error("Products fetching error:", err);
      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Category ya sorting change hone par products fetch
  useEffect(() => {
    let cancelled = false;

    const params = {
      category,
      sort,
    };

    if (search.trim()) {
      params.search = search.trim();
    }

    if (minPrice !== "") {
      params.minPrice = minPrice;
    }

    if (maxPrice !== "") {
      params.maxPrice = maxPrice;
    }

    API.get("/products", { params })
      .then((response) => {
        if (!cancelled) {
          setProducts(response.data.products || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("Products fetching error:", err);
          setError("Unable to load products. Please try again.");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [category, sort, search, minPrice, maxPrice]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleClear = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setCategory(initialCategory);
  };

  const pageTitle = category
    ? `${category} Collection`
    : "Shop All Products";

  return (
    <div className="shop-page">

      {/* SHOP HERO */}
      <section className="shop-hero">
        <div className="shop-hero-content">
          <p>DISCOVER YOUR STYLE</p>
          <h1>{category ? `${category} Collection` : "The Fashion Collection"}</h1>
          <span>
            Explore timeless essentials and contemporary fashion.
          </span>
        </div>
      </section>

      <section className="shop-container">

        {/* HEADING */}
        <div className="shop-heading">
          <div>
            <p className="shop-eyebrow">FASHIONFUSION COLLECTION</p>
            <h2>{pageTitle}</h2>
          </div>

          <span className="product-count">
            {products.length} Products
          </span>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="shop-filters">

          <form className="shop-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">SEARCH</button>
          </form>

          <select
            value={category}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Shoes">Shoes</option>
            <option value="Watches">Watches</option>
            <option value="Accessories">Accessories</option>
            <option value="Trending">Trending</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* PRICE FILTER */}
        <div className="price-filter">
          <h3>Filter by Price</h3>

          <input
            type="number"
            placeholder="Min Price ₹"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Max Price ₹"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <button
            onClick={() => fetchProducts()}
            type="button"
          >
            APPLY FILTER
          </button>

          <button
            className="clear-filter"
            onClick={handleClear}
            type="button"
          >
            CLEAR FILTERS
          </button>
        </div>

        {/* PRODUCTS */}
        {loading ? (
          <div className="shop-message">
            <h3>Loading Collection...</h3>
            <p>Please wait while we load your products.</p>
          </div>
        ) : error ? (
          <div className="shop-message">
            <h3>{error}</h3>
            <button className="shop-button" onClick={() => fetchProducts()}>
              TRY AGAIN
            </button>
          </div>
        ) : products.length > 0 ? (
          <div className="shop-products-grid">
            {products.map((product) => (
              <ProductCard
                product={product}
                key={product._id}
              />
            ))}
          </div>
        ) : (
          <div className="shop-message">
            <h3>No Products Found!</h3>
            <p>Try changing your search or filters.</p>

            <Link to="/shop" className="shop-button">
              VIEW ALL PRODUCTS
            </Link>
          </div>
        )}

      </section>
    </div>
  );
}

export default Shop;
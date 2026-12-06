import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";

import API from "../services/api";
import "../styles/Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const response = await API.get("/products");

      setProducts(response.data.products || []);
      setError("");
    } catch (err) {
      console.error("Product fetching error:", err);

      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    API.get("/products")
      .then((response) => {
        if (!ignore) {
          setProducts(response.data.products || []);
          setError("");
        }
      })
      .catch((err) => {
        console.error("Product fetching error:", err);

        if (!ignore) {
          setError("Unable to load products. Please try again.");
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const featuredProducts = products.filter(
    (product) => product.featured
  );

  const trendingProducts = featuredProducts.length
    ? featuredProducts.slice(0, 4)
    : products.slice(0, 4);

  return (
    <>
      <Hero />

      <CategorySection />

      <section className="featured-section section-padding">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">CURATED FOR YOU</p>

            <h2>Trending This Season</h2>

            <p>
              Our most-loved styles, selected just for you.
            </p>
          </div>

          {loading ? (
            <div className="loading-products">
              <h3>Discovering Your Style...</h3>
              <p>Please wait while we load our collection.</p>
            </div>
          ) : error ? (
            <div className="loading-products">
              <p>{error}</p>

              <button
                className="primary-btn"
                onClick={fetchProducts}
              >
                TRY AGAIN
              </button>
            </div>
          ) : trendingProducts.length > 0 ? (
            <div className="products-grid">

              {trendingProducts.map((product) => (
                <ProductCard
                  product={product}
                  key={product._id}
                />
              ))}

            </div>
          ) : (
            <div className="loading-products">
              <p>No products available currently.</p>
            </div>
          )}

          <div className="view-all">
            <Link to="/shop" className="primary-btn">
              VIEW ALL PRODUCTS
            </Link>
          </div>

        </div>
      </section>

      <section className="collection-banner">
        <div className="collection-content">

          <p>THE ART OF DRESSING WELL</p>

          <h2>Less But Better.</h2>

          <Link to="/shop" className="primary-btn">
            DISCOVER COLLECTION
          </Link>

        </div>
      </section>

      <section className="benefits-section">

        <div>
          <h3>FREE SHIPPING</h3>
          <p>On orders above ₹1999</p>
        </div>

        <div>
          <h3>SECURE PAYMENT</h3>
          <p>Secure checkout experience</p>
        </div>

        <div>
          <h3>EASY RETURNS</h3>
          <p>7-day return policy</p>
        </div>

        <div>
          <h3>PREMIUM QUALITY</h3>
          <p>Fashion made to last</p>
        </div>

      </section>

      <Newsletter />
    </>
  );
}

export default Home;
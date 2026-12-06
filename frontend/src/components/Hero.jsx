import { Link } from "react-router-dom";
import "../styles/Home.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="hero-subtitle">
          THE NEW SEASON COLLECTION
        </p>

        <h1>
          Style That <br />
          Speaks <span>For You.</span>
        </h1>

        <p className="hero-description">
          Discover timeless fashion, effortless elegance
          and styles that define your personality.
        </p>

        <Link to="/shop" className="primary-btn hero-btn">
          SHOP COLLECTION →
        </Link>

        <div className="hero-small-text">
          NEW ARRIVALS · 2026 COLLECTION
        </div>

      </div>
    </section>
  );
}

export default Hero;
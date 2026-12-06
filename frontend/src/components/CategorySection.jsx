import { Link } from "react-router-dom";
import "../styles/Home.css";

const categories = [
  {
    name: "MEN",
    subtitle: "Modern essentials",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
    category: "Men"
  },
  {
    name: "WOMEN",
    subtitle: "Elegance redefined",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    category: "Women"
  },
  {
    name: "SHOES",
    subtitle: "Step into style",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    category: "Shoes"
  },
  {
    name: "ACCESSORIES",
    subtitle: "Complete your look",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    category: "Accessories"
  }
];

function CategorySection() {
  return (
    <section className="category-section section-padding">
      <div className="container">

        <div className="section-heading">
          <h2>Explore Our Collections</h2>
          <p>Find your style. Define your statement.</p>
        </div>

        <div className="category-grid">

          {categories.map((category, index) => (
            <Link
              to={`/shop?category=${category.category}`}
              className="category-card"
              key={index}
            >
              <img src={category.image} alt={category.name} />

              <div className="category-overlay">
                <p>{category.subtitle}</p>
                <h3>{category.name}</h3>
                <span>SHOP NOW →</span>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

export default CategorySection;
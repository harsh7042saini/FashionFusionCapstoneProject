import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import "./Wishlist.css";

function Wishlist() {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState(() =>
    JSON.parse(localStorage.getItem("wishlist") || "[]")
  );

  const removeItem = (id) => {
    const updated = wishlist.filter(
      (item) => item._id !== id && item.productId !== id
    );

    localStorage.setItem("wishlist", JSON.stringify(updated));
    setWishlist(updated);
    toast.success("Removed from wishlist");
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existing = cart.find(
      (item) =>
        (item.productId || item._id) === product._id
    );

    if (existing) {
      if (existing.quantity >= product.stock) {
        toast.error("Available stock limit reached");
        return;
      }
      existing.quantity += 1;
    } else {
      if (product.stock < 1) {
        toast.error("Product is out of stock");
        return;
      }

      cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: product.sizes?.[0] || "",
        quantity: 1,
        stock: product.stock,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Added to cart!");
  };

  return (
    <main className="wishlist-page">
      <div className="wishlist-header">
        <span className="wishlist-eyebrow">YOUR PERSONAL COLLECTION</span>
        <h1>My Wishlist</h1>
        <p>All the styles you love, saved in one place.</p>
      </div>

      <div className="wishlist-container">
        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <Heart size={55} strokeWidth={1} />
            <h2>Your wishlist is empty</h2>
            <p>Save your favourite styles and find them here later.</p>
            <Link to="/shop" className="wishlist-shop-btn">
              Explore Collection <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-topbar">
              <p>{wishlist.length} saved item(s)</p>
              <Link to="/shop">Continue Shopping <ArrowRight size={15} /></Link>
            </div>

            <div className="wishlist-grid">
              {wishlist.map((product) => (
                <article className="wishlist-card" key={product._id}>
                  <div className="wishlist-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => navigate(`/product/${product._id}`)}
                    />

                    <button
                      className="wishlist-remove"
                      onClick={() => removeItem(product._id)}
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="wishlist-info">
                    <span>{product.category || "Fashion"}</span>
                    <h3>{product.name}</h3>

                    <div className="wishlist-price">
                      <strong>₹{product.price}</strong>
                      {product.oldPrice > product.price && (
                        <del>₹{product.oldPrice}</del>
                      )}
                    </div>

                    <div className="wishlist-actions">
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.stock < 1}
                      >
                        <ShoppingBag size={16} />
                        {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
                      </button>

                      <button
                        className="wishlist-view-btn"
                        onClick={() => navigate(`/product/${product._id}`)}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Wishlist;
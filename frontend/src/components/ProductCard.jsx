import { useEffect, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "./ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    return wishlist.some(
      (item) => item._id === product?._id
    );
  });

  useEffect(() => {
    const handleWishlistUpdated = () => {
      const wishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      setIsWishlisted(
        wishlist.some(
          (item) => item._id === product?._id
        )
      );
    };

    window.addEventListener("wishlistUpdated", handleWishlistUpdated);

    return () => {
      window.removeEventListener("wishlistUpdated", handleWishlistUpdated);
    };
  }, [product?._id]);

  // ADD OR REMOVE WISHLIST
  const handleWishlist = (e) => {
    e.stopPropagation();

    if (!product?._id) {
      toast.error("Product information unavailable");
      return;
    }

    let wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    const alreadyExists = wishlist.some(
      (item) => item._id === product._id
    );

    if (alreadyExists) {
      wishlist = wishlist.filter(
        (item) => item._id !== product._id
      );

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );

      setIsWishlisted(false);
      toast.success("Removed from wishlist");
    } else {
      wishlist.push(product);

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );

      setIsWishlisted(true);
      toast.success("Added to wishlist ❤️");
    }

    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  // ADD TO CART
  const handleAddToCart = (e) => {
    e.stopPropagation();

    if (!product?._id) {
      toast.error("Product information unavailable");
      return;
    }

    if (product.stock < 1) {
      toast.error("Product is out of stock");
      return;
    }

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = cart.find(
      (item) => item.productId === product._id
    );

    if (existingProduct) {
      if (existingProduct.quantity >= product.stock) {
        toast.error("Maximum available stock reached");
        return;
      }

      existingProduct.quantity += 1;
    } else {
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

    toast.success("Product added to cart!");
  };

  if (!product) return null;

  return (
    <div className="product-card">

      <div
        className="product-image"
        onClick={() => navigate(`/product/${product._id}`)}
      >

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          className={`product-wishlist-btn ${
            isWishlisted ? "wishlisted" : ""
          }`}
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <Heart
            size={20}
            fill={isWishlisted ? "#b33b3b" : "none"}
            color={isWishlisted ? "#b33b3b" : "currentColor"}
          />
        </button>

        <button
          type="button"
          className="product-quick-add"
          onClick={handleAddToCart}
          disabled={product.stock < 1}
        >
          <ShoppingBag size={16} />
          {product.stock < 1 ? "Out of Stock" : "Quick Add"}
        </button>

      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3
          onClick={() => navigate(`/product/${product._id}`)}
        >
          {product.name}
        </h3>

        <div className="product-price">
          <strong>₹{product.price}</strong>

          {product.oldPrice > product.price && (
            <del>₹{product.oldPrice}</del>
          )}
        </div>

      </div>

    </div>
  );
}

export default ProductCard;
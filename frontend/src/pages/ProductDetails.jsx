import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        const data = response.data.product || response.data;
        setProduct(data);

        if (data.sizes?.length > 0) {
          setSelectedSize(data.sizes[0]);
        }
      } catch (error) {
        console.error(error);
        toast.error("Product load nahi ho paya");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    if (product.sizes?.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingIndex = cart.findIndex(
      (item) =>
        item.productId === product._id &&
        item.size === selectedSize
    );

    if (existingIndex >= 0) {
      const newQuantity = cart[existingIndex].quantity + quantity;

      if (newQuantity > product.stock) {
        toast.error("Available stock se zyada quantity nahi le sakte");
        return;
      }

      cart[existingIndex].quantity = newQuantity;
    } else {
      cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity,
        stock: product.stock
      });
    }

    if (quantity > product.stock) {
      toast.error("Required quantity available nahi hai");
      return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Product added to cart!");
  };

  if (loading) {
    return <div className="details-message">Loading Product...</div>;
  }

  if (!product) {
    return (
      <div className="details-message">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/shop")}>Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="details-container">

        <button className="back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={17} /> BACK
        </button>

        <div className="details-layout">

          <div className="details-image">
            <img src={product.image} alt={product.name} />
            {product.badge && (
              <span className="details-badge">{product.badge}</span>
            )}
          </div>

          <div className="details-info">

            <p className="details-category">{product.category}</p>

            <h1>{product.name}</h1>

            <div className="details-price">
              <span>₹{product.price}</span>
              {product.oldPrice > product.price && (
                <del>₹{product.oldPrice}</del>
              )}
            </div>

            <p className="details-description">
              {product.description}
            </p>

            <div className="details-stock">
              {product.stock > 0
                ? `${product.stock} items available`
                : "Out of Stock"}
            </div>

            {product.sizes?.length > 0 && (
              <div className="size-selector">
                <h3>Select Size</h3>

                <div className="size-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={selectedSize === size ? "active" : ""}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="quantity-selector">
              <h3>Quantity</h3>

              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                >
                  +
                </button>
              </div>
            </div>

            <button
              className="add-cart-button"
              onClick={addToCart}
              disabled={product.stock <= 0}
            >
              <ShoppingBag size={18} />
              {product.stock > 0 ? "ADD TO CART" : "OUT OF STOCK"}
            </button>

            <div className="details-extra">
              <p>✓ Premium Quality Products</p>
              <p>✓ Secure Shopping Experience</p>
              <p>✓ Fashion That Defines You</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
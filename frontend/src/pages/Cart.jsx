import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import "../styles/Cart.css";

function Cart() {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  };

  useEffect(() => {
    const handleCartUpdate = () => loadCart();

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);

  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQuantity = (index) => {
    const updatedCart = [...cart];
    const item = updatedCart[index];

    if (item.quantity >= item.stock) {
      toast.error("Available stock limit reached");
      return;
    }

    item.quantity += 1;
    saveCart(updatedCart);
  };

  const decreaseQuantity = (index) => {
    const updatedCart = [...cart];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      saveCart(updatedCart);
    }
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    saveCart(updatedCart);
    toast.success("Product removed from cart");
  };

  const clearCart = () => {
    saveCart([]);
    toast.success("Cart cleared");
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99;
  const total = subtotal + shipping;

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <ShoppingBag size={65} strokeWidth={1} />

        <h1>Your Cart is Empty</h1>

        <p>
          Looks like you haven't added anything to your shopping bag yet.
        </p>

        <Link to="/shop" className="cart-shop-button">
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">

        <div className="cart-heading">
          <div>
            <p>YOUR SHOPPING BAG</p>
            <h1>Shopping Cart</h1>
          </div>

          <span>{totalItems} Items</span>
        </div>

        <div className="cart-layout">

          {/* CART ITEMS */}
          <div className="cart-items">

            <div className="cart-table-heading">
              <span>PRODUCT</span>
              <span>PRICE</span>
              <span>QUANTITY</span>
              <span>TOTAL</span>
            </div>

            {cart.map((item, index) => (
              <div className="cart-item" key={`${item.productId}-${item.size}`}>

                <div className="cart-product">
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>

                    {item.size && (
                      <p>Size: {item.size}</p>
                    )}

                    <button
                      className="remove-mobile"
                      onClick={() => removeItem(index)}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>

                <div className="cart-price">
                  ₹{item.price}
                </div>

                <div className="cart-quantity">
                  <button onClick={() => decreaseQuantity(index)}>
                    <Minus size={13} />
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(index)}>
                    <Plus size={13} />
                  </button>
                </div>

                <div className="cart-total">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </div>

                <button
                  className="remove-item"
                  onClick={() => removeItem(index)}
                  aria-label="Remove product"
                >
                  <Trash2 size={17} />
                </button>

              </div>
            ))}

            <div className="cart-actions">
              <Link to="/shop" className="continue-shopping">
                ← CONTINUE SHOPPING
              </Link>

              <button onClick={clearCart} className="clear-cart">
                CLEAR CART
              </button>
            </div>

          </div>

          {/* ORDER SUMMARY */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? "FREE" : `₹${shipping}`}
              </span>
            </div>

            <p className="shipping-note">
              {subtotal >= 1999
                ? "Congratulations! You get free shipping."
                : `Add ₹${(1999 - subtotal).toLocaleString("en-IN")} more for free shipping.`}
            </p>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <Link to="/checkout" className="checkout-button">
              PROCEED TO CHECKOUT
            </Link>

            <p className="secure-checkout">
              Secure checkout experience
            </p>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;
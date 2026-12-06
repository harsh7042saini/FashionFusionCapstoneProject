import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../services/api";
import "../styles/Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      toast.error("Your cart is empty");
      navigate("/shop");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      toast.error("Enter a valid 6-digit pincode");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        customer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
        },

        shippingAddress: {
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },

        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          size: item.size,
        })),

        paymentMethod: "Cash on Delivery",
      };

      const response = await API.post("/orders", orderData);

      if (response.data.success) {
        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("cartUpdated"));

        toast.success("Your order has been placed!");

        navigate("/order-success", {
          state: { order: response.data.order },
        });
      }
    } catch (error) {
      console.error("Checkout error:", error);

      toast.error(
        error.response?.data?.message || "Unable to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <Link to="/shop">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-heading">
          <p>FASHIONFUSION CHECKOUT</p>
          <h1>Complete Your Order</h1>
        </div>

        <div className="checkout-layout">

          <form className="checkout-form" onSubmit={handleSubmit}>

            <h2>Shipping Information</h2>

            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label>Mobile Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="10 digit mobile number"
              maxLength="10"
              required
            />

            <label>Full Address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="House number, street, area"
              required
            />

            <div className="checkout-two-columns">
              <div>
                <label>City</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>State</label>
                <input
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Pincode</label>
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              maxLength="6"
              placeholder="6 digit pincode"
              required
            />

            <h2 className="payment-heading">Payment Method</h2>

            <div className="payment-option">
              <input type="radio" checked readOnly />
              <span>Cash on Delivery (COD)</span>
            </div>

            <button
              type="submit"
              className="place-order-button"
              disabled={loading}
            >
              {loading ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>

          </form>

          <div className="checkout-summary">

            <h2>Order Summary</h2>

            {cart.map((item, index) => (
              <div className="checkout-product" key={index}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            ))}

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="checkout-total-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>

            <div className="checkout-grand-total">
              <span>Total Amount</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
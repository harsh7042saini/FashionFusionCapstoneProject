import { Link, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import "../styles/OrderSuccess.css";

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="order-success-page">
      <div className="success-card">

        <CheckCircle size={75} />

        <p className="success-label">FASHIONFUSION</p>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with us. Your order has been received.
        </p>

        {order && (
          <div className="success-order-details">
            <p>
              Order ID: <strong>{order._id}</strong>
            </p>

            <p>
              Total Amount:{" "}
              <strong>
                ₹{Number(order.totalAmount).toLocaleString("en-IN")}
              </strong>
            </p>

            <p>Status: <strong>{order.status}</strong></p>
          </div>
        )}

        <Link to="/shop" className="success-button">
          CONTINUE SHOPPING
        </Link>

        <Link to="/" className="success-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default OrderSuccess;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingBag, RefreshCw, XCircle } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";
import "./MyOrders.css";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  // FETCH CUSTOMER ORDERS
  useEffect(() => {
    let ignore = false;

    const loadOrders = async () => {
      try {
        const response = await API.get("/orders/my-orders");

        if (!ignore) {
          setOrders(response.data.orders || []);
        }
      } catch (error) {
        if (!ignore) {
          toast.error(
            error.response?.data?.message || "Unable to load your orders"
          );

          if (error.response?.status === 401) {
            navigate("/login");
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      ignore = true;
    };
  }, [navigate]);

  // CANCEL ORDER
  const cancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(orderId);

      const response = await API.put(
        `/orders/${orderId}/cancel`
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? response.data.order
            : order
        )
      );

      toast.success("Your order has been cancelled!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to cancel order"
      );
    } finally {
      setCancellingId(null);
    }
  };

  // DATE FORMAT
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // STATUS CLASS
  const getStatusClass = (status) => {
    return status?.toLowerCase() || "pending";
  };

  if (loading) {
    return (
      <div className="my-orders-loading">
        <RefreshCw size={28} className="orders-loader-icon" />
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <main className="my-orders-page">

      {/* HEADER */}
      <section className="my-orders-header">
        <span>YOUR ACCOUNT</span>
        <h1>My Orders</h1>
        <p>Track your purchases and manage your orders.</p>
      </section>

      <div className="my-orders-container">

        {/* ORDER SUMMARY */}
        <div className="my-orders-summary">
          <div>
            <Package size={24} />
            <div>
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>
          </div>

          <div>
            <div>
              <span>Delivered</span>
              <strong>
                {orders.filter(
                  (order) => order.status === "Delivered"
                ).length}
              </strong>
            </div>
          </div>

          <div>
            <div>
              <span>Pending</span>
              <strong>
                {orders.filter(
                  (order) => order.status === "Pending"
                ).length}
              </strong>
            </div>
          </div>
        </div>

        {/* EMPTY ORDERS */}
        {orders.length === 0 ? (

          <div className="my-orders-empty">
            <ShoppingBag size={55} />

            <h2>No Orders Yet</h2>

            <p>
              You haven't placed any orders. Explore our collection
              and find something you love.
            </p>

            <button onClick={() => navigate("/shop")}>
              Start Shopping
            </button>
          </div>

        ) : (

          <div className="my-orders-list">

            {orders.map((order) => (

              <article
                className="my-order-card"
                key={order._id}
              >

                {/* ORDER TOP */}
                <div className="my-order-top">

                  <div>
                    <span>ORDER NUMBER</span>
                    <strong>
                      #{order._id.slice(-8).toUpperCase()}
                    </strong>
                  </div>

                  <div>
                    <span>ORDER DATE</span>
                    <strong>
                      {formatDate(order.createdAt)}
                    </strong>
                  </div>

                  <div>
                    <span>TOTAL AMOUNT</span>
                    <strong>₹{order.totalAmount}</strong>
                  </div>

                </div>

                {/* ORDER PRODUCTS */}
                <div className="my-order-products">

                  {order.items?.map((item, index) => (

                    <div
                      className="my-order-product"
                      key={`${item.productId}-${index}`}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="my-order-product-info">
                        <h3>{item.name}</h3>

                        <p>Quantity: {item.quantity}</p>

                        {item.size && (
                          <p>Size: {item.size}</p>
                        )}

                        <strong>₹{item.price}</strong>
                      </div>

                    </div>

                  ))}

                </div>

                {/* ORDER BOTTOM */}
                <div className="my-order-bottom">

                  <div className="my-order-payment">
                    <span>Payment Method</span>
                    <strong>
                      {order.paymentMethod || "Cash on Delivery"}
                    </strong>
                  </div>

                  <div className="my-order-status-area">

                    <span className="my-order-status-label">
                      Order Status
                    </span>

                    <span
                      className={`my-order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                  </div>

                  {order.status === "Pending" && (

                    <button
                      className="cancel-order-btn"
                      onClick={() => cancelOrder(order._id)}
                      disabled={cancellingId === order._id}
                    >
                      <XCircle size={16} />

                      {cancellingId === order._id
                        ? "Cancelling..."
                        : "Cancel Order"}
                    </button>

                  )}

                </div>

              </article>

            ))}

          </div>

        )}

        <button
          className="my-orders-shop-btn"
          onClick={() => navigate("/shop")}
        >
          Continue Shopping
        </button>

      </div>

    </main>
  );
}

export default MyOrders;
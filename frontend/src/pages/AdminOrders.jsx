import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";
import "./AdminOrders.css";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const statuses = [
    "Pending",
    "Confirmed",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  // FETCH ALL ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const userResponse = await API.get("/auth/me");
      const currentUser = userResponse.data.user;

      if (!currentUser || currentUser.role !== "admin") {
        toast.error("Admin access required");
        navigate("/");
        return;
      }

      const response = await API.get("/orders");

      setOrders(response.data.orders || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load orders"
      );

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadOrders = async () => {
      try {
        const userResponse = await API.get("/auth/me");
        const currentUser = userResponse.data.user;

        if (!currentUser || currentUser.role !== "admin") {
          toast.error("Admin access required");
          navigate("/");
          return;
        }

        const response = await API.get("/orders");

        if (!cancelled) {
          setOrders(response.data.orders || []);
        }
      } catch (error) {
        if (cancelled) return;

        toast.error(
          error.response?.data?.message || "Unable to load orders"
        );

        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          navigate("/login");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  // UPDATE ORDER STATUS
  const updateStatus = async (orderId, status) => {
    try {
      setUpdatingId(orderId);

      const response = await API.put(
        `/orders/${orderId}/status`,
        { status }
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? response.data.order
            : order
        )
      );

      toast.success("Order status updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to update status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="admin-orders-loading">
        <div className="admin-orders-spinner"></div>
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <main className="admin-orders-page">

      {/* HEADER */}
      <div className="admin-orders-header">
        <div>
          <span className="admin-orders-label">
            FASHIONFUSION ADMIN PANEL
          </span>

          <h1>Order Management</h1>

          <p>Manage and track all customer orders.</p>
        </div>

        <button
          className="admin-refresh-btn"
          onClick={fetchOrders}
        >
          <RefreshCw size={17} />
          Refresh Orders
        </button>
      </div>

      {/* STATISTICS */}
      <div className="admin-orders-stats">

        <div className="admin-stat-card">
          <Package size={22} />
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>

        <div className="admin-stat-card">
          <span>Pending Orders</span>
          <strong>
            {orders.filter((order) => order.status === "Pending").length}
          </strong>
        </div>

        <div className="admin-stat-card">
          <span>Shipped Orders</span>
          <strong>
            {orders.filter((order) => order.status === "Shipped").length}
          </strong>
        </div>

        <div className="admin-stat-card">
          <span>Delivered Orders</span>
          <strong>
            {orders.filter((order) => order.status === "Delivered").length}
          </strong>
        </div>

      </div>

      {/* ORDERS LIST */}
      {orders.length === 0 ? (

        <div className="admin-orders-empty">
          <Package size={50} />
          <h2>No Orders Found</h2>
          <p>Customer orders will appear here.</p>
        </div>

      ) : (

        <div className="admin-orders-list">

          {orders.map((order) => (

            <article
              className="admin-order-card"
              key={order._id}
            >

              {/* ORDER HEADER */}
              <div className="admin-order-top">

                <div>
                  <span>ORDER ID</span>
                  <strong>
                    #{order._id.slice(-8).toUpperCase()}
                  </strong>
                </div>

                <div>
                  <span>ORDER DATE</span>
                  <strong>{formatDate(order.createdAt)}</strong>
                </div>

                <div>
                  <span>TOTAL AMOUNT</span>
                  <strong>₹{order.totalAmount}</strong>
                </div>

              </div>

              {/* ORDER DETAILS */}
              <div className="admin-order-content">

                {/* CUSTOMER */}
                <div className="admin-order-customer">
                  <h3>Customer Details</h3>

                  <p>
                    <strong>Name:</strong>{" "}
                    {order.customer?.name || "N/A"}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {order.customer?.email || "N/A"}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {order.customer?.phone || "N/A"}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {order.shippingAddress?.address || "N/A"},{" "}
                    {order.shippingAddress?.city || ""},{" "}
                    {order.shippingAddress?.state || ""} -{" "}
                    {order.shippingAddress?.pincode || ""}
                  </p>

                  <p>
                    <strong>Payment:</strong>{" "}
                    {order.paymentMethod || "Cash on Delivery"}
                  </p>
                </div>

                {/* PRODUCTS */}
                <div className="admin-order-products">
                  <h3>Products Ordered</h3>

                  {order.items?.map((item, index) => (

                    <div
                      className="admin-order-product"
                      key={`${item.productId}-${index}`}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div>
                        <strong>{item.name}</strong>

                        <span>
                          Quantity: {item.quantity}
                        </span>

                        {item.size && (
                          <span>Size: {item.size}</span>
                        )}

                        <span>
                          Price: ₹{item.price}
                        </span>
                      </div>

                    </div>

                  ))}

                </div>

              </div>

              {/* ORDER FOOTER */}
              <div className="admin-order-bottom">

                <div className="admin-order-total">
                  <span>Subtotal: ₹{order.subtotal}</span>
                  <span>Shipping: ₹{order.shipping}</span>
                  <strong>Total: ₹{order.totalAmount}</strong>
                </div>

                <div className="admin-order-status">

                  <label htmlFor={`status-${order._id}`}>
                    Order Status
                  </label>

                  <select
                    id={`status-${order._id}`}
                    value={order.status}
                    disabled={
                      updatingId === order._id ||
                      order.status === "Cancelled" ||
                      order.status === "Delivered"
                    }
                    onChange={(e) =>
                      updateStatus(order._id, e.target.value)
                    }
                  >

                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}

                  </select>

                  {updatingId === order._id && (
                    <span className="admin-updating-text">
                      Updating...
                    </span>
                  )}

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

      <button
        className="admin-orders-back"
        onClick={() => navigate("/admin")}
      >
        Back to Dashboard
      </button>

    </main>
  );
}

export default AdminOrders;
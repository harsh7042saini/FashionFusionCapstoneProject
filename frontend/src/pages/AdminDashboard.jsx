import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../services/api";
import "../styles/Admin.css";

const initialForm = {
  name: "",
  description: "",
  price: "",
  oldPrice: "",
  image: "",
  category: "Men",
  stock: "",
  sizes: "",
  badge: "NEW",
  featured: false,
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await API.get("/products");
      setProducts(response.data.products || []);
    } catch {
      toast.error("Products load nahi ho paaye");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const response = await API.get("/auth/me");

        if (response.data.user?.role !== "admin") {
          toast.error("Admin access required");
          navigate("/");
          return;
        }

        fetchProducts();
      } catch {
        toast.error("Please login as admin");
        navigate("/login");
      }
    };

    checkAdmin();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const productData = {
        ...form,
        price: Number(form.price),
        oldPrice: Number(form.oldPrice || 0),
        stock: Number(form.stock),
        sizes: form.sizes
          .split(",")
          .map((size) => size.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        toast.success("Product updated successfully!");
      } else {
        await API.post("/products", productData);
        toast.success("Product added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to save product"
      );
    } finally {
      setSaving(false);
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      oldPrice: product.oldPrice || "",
      image: product.image || "",
      category: product.category || "Men",
      stock: product.stock || "",
      sizes: product.sizes?.join(", ") || "",
      badge: product.badge || "NEW",
      featured: Boolean(product.featured),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/products/${id}`);
      toast.success("Product deleted successfully!");
      fetchProducts();
    } catch {
      toast.error("Unable to delete product");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  return (
    <div className="admin-page">
      <div className="admin-container">

        <div className="admin-heading">
          <div>
            <p>FASHIONFUSION MANAGEMENT</p>
            <h1>Admin Dashboard</h1>
          </div>

          <button onClick={() => navigate("/")}>
            VIEW STORE
          </button>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>

          <div className="admin-stat-card">
            <span>Categories</span>
            <h2>
              {new Set(products.map((p) => p.category)).size}
            </h2>
          </div>

          <div className="admin-stat-card">
            <span>Featured Products</span>
            <h2>{products.filter((p) => p.featured).length}</h2>
          </div>
        </div>

        <div className="admin-form-section">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

          <form onSubmit={handleSubmit} className="admin-form">

            <div className="admin-form-grid">

              <div>
                <label>Product Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Watches">Watches</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Trending">Trending</option>
                </select>
              </div>

              <div>
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Old Price</label>
                <input
                  type="number"
                  name="oldPrice"
                  min="0"
                  value={form.oldPrice}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Badge</label>
                <input
                  name="badge"
                  value={form.badge}
                  onChange={handleChange}
                  placeholder="NEW / SALE / BESTSELLER"
                />
              </div>

            </div>

            <label>Product Image URL</label>
            <input
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />

            <label>Sizes (comma separated)</label>
            <input
              name="sizes"
              value={form.sizes}
              onChange={handleChange}
              placeholder="S, M, L, XL"
            />

            <label className="featured-checkbox">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
              />
              Show in Featured Products
            </label>

            <div className="admin-form-actions">
              <button type="submit" disabled={saving}>
                {saving
                  ? "SAVING..."
                  : editingId
                  ? "UPDATE PRODUCT"
                  : "ADD PRODUCT"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="admin-cancel"
                  onClick={cancelEdit}
                >
                  CANCEL
                </button>
              )}
            </div>

          </form>
        </div>

        <div className="admin-products-section">
          <h2>Manage Products</h2>

          {loading ? (
            <p>Loading products...</p>
          ) : (
            <div className="admin-product-list">

              {products.map((product) => (
                <div className="admin-product-row" key={product._id}>

                  <img src={product.image} alt={product.name} />

                  <div className="admin-product-info">
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                    <strong>₹{product.price}</strong>
                  </div>

                  <button onClick={() => editProduct(product)}>
                    EDIT
                  </button>

                  <button
                    className="delete-product-btn"
                    onClick={() => deleteProduct(product._id)}
                  >
                    DELETE
                  </button>

                </div>
              ))}

              {products.length === 0 && <p>No products available.</p>}

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
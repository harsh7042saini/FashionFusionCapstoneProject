import { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  LogOut,
  Package,
  LayoutDashboard,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const updateNavbar = () => {
    const savedUser = localStorage.getItem("user");
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    setUser(savedUser ? JSON.parse(savedUser) : null);

    const count = cart.reduce(
      (total, item) => total + Number(item.quantity || 1),
      0
    );

    setCartCount(count);
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(updateNavbar, 0);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname]);

  useEffect(() => {
    window.addEventListener("storage", updateNavbar);
    window.addEventListener("cartUpdated", updateNavbar);

    return () => {
      window.removeEventListener("storage", updateNavbar);
      window.removeEventListener("cartUpdated", updateNavbar);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchText.trim()) {
      toast.error("Please enter something to search");
      return;
    }

    navigate(`/shop?search=${encodeURIComponent(searchText.trim())}`);
    setSearchOpen(false);
    setSearchText("");
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    toast.success("Logged out successfully!");

    navigate("/");
    setMenuOpen(false);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          FASHION<span>FUSION</span>
          <small>STYLE THAT DEFINES YOU</small>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/shop" onClick={closeMenu}>Shop</Link>
          <Link to="/men" onClick={closeMenu}>Men</Link>
          <Link to="/women" onClick={closeMenu}>Women</Link>
          <Link to="/shoes" onClick={closeMenu}>Shoes</Link>
          <Link to="/watches" onClick={closeMenu}>Watches</Link>
          <Link to="/accessories" onClick={closeMenu}>Accessories</Link>
          <Link to="/trending" onClick={closeMenu}>Trending</Link>

          {user && (
            <Link to="/my-orders" onClick={closeMenu} className="mobile-only-link">
              My Orders
            </Link>
          )}

          {user?.role === "admin" && (
            <>
              <Link to="/admin" onClick={closeMenu} className="mobile-only-link">
                Admin Dashboard
              </Link>
              <Link to="/admin/orders" onClick={closeMenu} className="mobile-only-link">
                Manage Orders
              </Link>
            </>
          )}

          {user && (
            <button
              className="mobile-logout-btn"
              onClick={handleLogout}
            >
              <LogOut size={16} /> Logout
            </button>
          )}
        </nav>

        <div className="navbar-actions">

          <button
            className="navbar-icon"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
          >
            <Search size={21} />
          </button>

          {user ? (
            <div className="navbar-account">
              <button className="navbar-icon account-icon" aria-label="Account">
                <User size={21} />
              </button>

              <div className="account-dropdown">
                <div className="account-user-info">
                  <strong>{user.name || "Welcome"}</strong>
                  <span>{user.email}</span>
                </div>

                <Link to="/my-orders">
                  <Package size={16} /> My Orders
                </Link>

                {user.role === "admin" && (
                  <>
                    <Link to="/admin">
                      <LayoutDashboard size={16} /> Admin Dashboard
                    </Link>

                    <Link to="/admin/orders">
                      <Package size={16} /> Manage Orders
                    </Link>
                  </>
                )}

                <button onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="navbar-icon" aria-label="Login">
              <User size={21} />
            </Link>
          )}

          <Link to="/cart" className="navbar-icon cart-icon" aria-label="Shopping cart">
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <form className="navbar-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            autoFocus
          />
          <button type="submit">
            <Search size={18} /> Search
          </button>
        </form>
      )}
    </header>
  );
}

export default Navbar;
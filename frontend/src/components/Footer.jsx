import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <h2>FASHION<span>FUSION.</span></h2>

          <p>
            Redefining everyday fashion with timeless
            styles and effortless elegance.
          </p>

          <div className="social-icons">
            <span>INSTAGRAM</span>
            <span>FACEBOOK</span>
            <span>TWITTER</span>
          </div>
        </div>

        <div>
          <h3>SHOP</h3>
          <Link to="/shop">All Products</Link>
          <Link to="/shop?category=Men">Men</Link>
          <Link to="/shop?category=Women">Women</Link>
          <Link to="/shop?category=Shoes">Shoes</Link>
        </div>

        <div>
          <h3>HELP</h3>
          <Link to="/profile">My Account</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>

        <div>
          <h3>CONTACT</h3>
          <p>Email: support@fashionfusion.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 FashionFusion. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
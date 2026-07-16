import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">

        <div>
          <h2>FashionHub</h2>
          <p>
            Discover premium fashion collections with modern styles and
            unbeatable quality.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Cart</li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>

          <p>Email : support@fashionhub.com</p>

          <p>Phone : +91 9876543210</p>
        </div>

      </div>

      <div className="copyright">
        © 2026 FashionHub. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
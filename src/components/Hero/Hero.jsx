import { Link } from "react-router-dom";
import "./Hero.css";
import heroImage from "../../assets/hero/hero.png";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-container">

        {/* Left Side */}

        <div className="hero-left">

          <span className="hero-tag">

            ✨ NEW ARRIVALS 2026

          </span>

          <h1>

            Discover Premium
            <br />
            Fashion Collection

          </h1>

          <p>

            Elevate your style with premium clothing,
            trendy footwear, and luxury accessories.
            Crafted for comfort, confidence, and every occasion.

          </p>

          <div className="hero-buttons">

            <Link
              to="/products"
              className="hero-btn primary-btn"
            >
              Shop Now →
            </Link>

            <Link
              to="/products"
              className="hero-btn secondary-btn"
            >
              Explore Collection
            </Link>

          </div>

          <div className="hero-features">

            <div className="feature-card">

              ⭐
              <h3>50K+</h3>
              <span>Happy Customers</span>

            </div>

            <div className="feature-card">

              🚚
              <h3>Free</h3>
              <span>Shipping</span>

            </div>

            <div className="feature-card">

              🔄
              <h3>7 Days</h3>
              <span>Easy Return</span>

            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="hero-right">

          <img
  src={heroImage}
  alt="Fashion Model"
  className="hero-image"
/>
  

        </div>

      </div>

    </section>
  );
}

export default Hero;
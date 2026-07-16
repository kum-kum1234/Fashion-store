import { useParams } from "react-router-dom";
import { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ProductGallery from "../../components/ProductGallery/ProductGallery";
import WishlistButton from "../../components/WishlistButton/WishlistButton";
import toast from "react-hot-toast";
import useCart from "../../hooks/useCart";

import { products } from "../../data/products";

import "./ProductDetails.css";

function ProductDetails() {

  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="container">
          <h2 className="not-found">
            Product Not Found
          </h2>
        </div>

        <Footer />
      </>
    );
  }

  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] || ""
  );

  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] || ""
  );

  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
     toast.success("Product added to cart!");
    addToCart(
      {
        ...product,
        selectedColor,
        selectedSize,
      },
      quantity
    );

  };

  return (
    <>
      <Navbar />

      <section className="product-details">

        <div className="container details-container">

          {/* LEFT SIDE */}

          <div className="image-section">

            <WishlistButton
              product={product}
            />

            <ProductGallery
              images={product.images || [product.image]}
              name={product.name}
            />

          </div>

          {/* RIGHT SIDE */}

          <div className="info-section">

            <span className="category">

              {product.category}

            </span>

            <p className="product-id">

              SKU : FH-{product.id}

            </p>

            <h1 className="product-title">

              {product.name}

            </h1>

            <div className="rating">

              <span className="stars">

                ⭐⭐⭐⭐⭐

              </span>

              <span>

                {product.rating} ({Math.floor(product.rating * 100)}+ Reviews)

              </span>

            </div>

            <div className="price-box">

              <h2 className="price">

                ₹{product.price}

              </h2>

              <span className="old-price">

                ₹{product.price + 1000}

              </span>

              <span className="discount">

                22% OFF

              </span>

            </div>

            <div
              className={
                product.inStock
                  ? "stock in-stock"
                  : "stock out-stock"
              }
            >

              {product.inStock
                ? "✅ In Stock"
                : "❌ Out of Stock"}

            </div>

            <p className="description">

              {product.description}

            </p>

            <div className="delivery-info">

              <p>🚚 Free Delivery</p>

              <p>🔄 7 Days Easy Return</p>

              <p>💳 Cash on Delivery Available</p>

              <p>🔒 100% Secure Payment</p>

            </div>

            <div className="features">

              <p>✔ Premium Quality</p>

              <p>✔ Lightweight Fabric</p>

              <p>✔ Comfortable Fit</p>

              <p>✔ Easy Wash</p>

            </div>

            <h3>

              Select Color

            </h3>
                        <div className="options">

              {product.colors?.map((color) => (

                <button
                  key={color}
                  className={
                    selectedColor === color
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    setSelectedColor(color)
                  }
                >
                  {color}
                </button>

              ))}

            </div>

            <p className="selected-option">

              Selected Color :
              <strong> {selectedColor}</strong>

            </p>

            <h3>

              Select Size

            </h3>

            <div className="options">

              {product.sizes?.map((size) => (

                <button
                  key={size}
                  className={
                    selectedSize === size
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    setSelectedSize(size)
                  }
                >
                  {size}
                </button>

              ))}

            </div>

            <p className="selected-option">

              Selected Size :
              <strong> {selectedSize}</strong>

            </p>

            <h3>

              Quantity

            </h3>

            <div className="quantity-box">

              <button
                onClick={decreaseQuantity}
              >
                −
              </button>

              <span>

                {quantity}

              </span>

              <button
                onClick={increaseQuantity}
              >
                +
              </button>

            </div>

            <div className="action-buttons">

              <button
                className="cart-btn"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >

                {product.inStock
                  ? "🛒 Add To Cart"
                  : "Out Of Stock"}

              </button>

              <button
                className="buy-btn"
                disabled={!product.inStock}
              >

                ⚡ Buy Now

              </button>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </>

  );

}

export default ProductDetails;
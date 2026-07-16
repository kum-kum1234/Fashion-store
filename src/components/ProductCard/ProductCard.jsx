import { Link } from "react-router-dom";

import WishlistButton from "../WishlistButton/WishlistButton";

import "./ProductCard.css";

function ProductCard({ product }) {

  return (

    <div className="product-card">

      <WishlistButton product={product} />

      <img
        src={product.images?.[0]}
        alt={product.name}
      />

      <div className="product-info">

        <span>{product.category}</span>

        <h3>{product.name}</h3>

        <p>⭐ {product.rating}</p>

        <h2>₹ {product.price}</h2>

        <Link
          className="view-btn"
          to={`/product/${product.id}`}
        >
          View Product
        </Link>

      </div>

    </div>

  );

}

export default ProductCard;
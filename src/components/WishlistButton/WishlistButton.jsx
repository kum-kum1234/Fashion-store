import { FaHeart, FaRegHeart } from "react-icons/fa";
import useWishlist from "../../hooks/useWishlist";

import "./WishlistButton.css";

function WishlistButton({ product }) {

  const {
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useWishlist();

  const wishlisted = isWishlisted(product.id);

  const handleClick = () => {

    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }

  };

  return (
    <button
      className="wishlist-btn"
      onClick={handleClick}
    >
      {wishlisted ? (
        <FaHeart />
      ) : (
        <FaRegHeart />
      )}
    </button>
  );
}

export default WishlistButton;
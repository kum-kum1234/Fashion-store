import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import useWishlist from "../../hooks/useWishlist";
import useCart from "../../hooks/useCart";

import "./Wishlist.css";

function Wishlist() {

    const {
        wishlistItems,
        removeFromWishlist,
    } = useWishlist();

    const {
        addToCart,
    } = useCart();

    return (

        <>

            <Navbar />

            <section className="wishlist-page section">

                <div className="container">

                    <h1 className="section-title">

                        My Wishlist ❤️

                    </h1>

                    {

                        wishlistItems.length === 0 ?

                            (

                                <div className="empty">

                                    <h2>

                                        Wishlist is Empty

                                    </h2>

                                    <p>

                                        Save your favourite products here.

                                    </p>

                                </div>

                            )

                            :

                            (

                                wishlistItems.map(product => (

                                    <div
                                        key={product.id}
                                        className="wishlist-item"
                                    >

                                        <img
                                            src={product.images?.[0]}
                                            alt={product.name}
                                        />

                                        <div>

                                            <h2>

                                                {product.name}

                                            </h2>

                                            <p>

                                                {product.category}

                                            </p>

                                            <h3>

                                                ₹ {product.price}

                                            </h3>

                                        </div>

                                        <button

                                            className="move-btn"

                                            onClick={() =>
                                                addToCart(product)
                                            }

                                        >

                                            Move To Cart

                                        </button>

                                        <button

                                            className="remove-btn"

                                            onClick={() =>
                                                removeFromWishlist(product.id)
                                            }

                                        >

                                            Remove

                                        </button>

                                    </div>

                                ))

                            )

                    }

                </div>

            </section>

            <Footer />

        </>

    );

}

export default Wishlist;
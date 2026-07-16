import { NavLink } from "react-router-dom";

import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import useCart from "../../hooks/useCart";
import useWishlist from "../../hooks/useWishlist";

import "./Navbar.css";

function Navbar() {

    const { totalItems } = useCart();

    const { wishlistItems } = useWishlist();
    return (

        <header className="navbar">

            <div className="container navbar-container">

                <div className="logo">

                       🛍 FashionHub
                </div>

                <nav>

                    <NavLink to="/">

                        Home

                    </NavLink>

                    <NavLink to="/products">

                        Products

                    </NavLink>

                    <NavLink
                        to="/wishlist"
                        className="cart-link"
                    >

                        <FaHeart />

                        <span>

                            {wishlistItems.length}

                        </span>

                    </NavLink>

                    <NavLink
                        to="/cart"
                        className="cart-link"
                    >

                        <FaShoppingCart />

                        <span>

                            {totalItems}

                        </span>

                    </NavLink>
                    <ThemeToggle />


                </nav>

            </div>

        </header>

    );

}

export default Navbar;
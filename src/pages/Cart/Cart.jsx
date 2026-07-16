import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import useCart from "../../hooks/useCart";

import "./Cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />

      <section className="cart-page section">

        <div className="container">

          <h1 className="section-title">
            Shopping Cart
          </h1>

          {cartItems.length === 0 ? (

            <div className="empty-cart">

              <h2>Your Cart is Empty</h2>

              <p>
                Add some amazing fashion products.
              </p>

            </div>

          ) : (

            <>

              {cartItems.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                  />

                  <div className="cart-info">

                    <h2>{item.name}</h2>

                    <p>{item.category}</p>

                    <h3>
                      ₹ {item.price}
                    </h3>

                  </div>

                  <div className="quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                  <h3>

                    ₹ {item.price * item.quantity}

                  </h3>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              ))}

              <div className="cart-summary">

                <h2>

                  Total : ₹ {totalPrice}

                </h2>

                <button className="checkout-btn">

                  Checkout

                </button>

              </div>

            </>

          )}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Cart;
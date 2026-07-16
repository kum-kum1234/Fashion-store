import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(

  <React.StrictMode>

    <BrowserRouter>

      <ThemeProvider>

        <WishlistProvider>

          <CartProvider>

            <App />
            <Toaster
    position="top-right"
    toastOptions={{
        duration: 2000,
    }}
/>

          </CartProvider>

        </WishlistProvider>

      </ThemeProvider>

    </BrowserRouter>

  </React.StrictMode>

);
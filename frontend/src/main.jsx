import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import App from "./App";

import "./assets/css/style.css";
import "./assets/css/responsive.css";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "react-toastify/dist/ReactToastify.css";

import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
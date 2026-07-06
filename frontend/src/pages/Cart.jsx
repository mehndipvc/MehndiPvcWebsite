import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  const token = localStorage.getItem("userToken");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`${API}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      

      setCartItems(res.data.cart || []);
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  const increaseQty = async (id, quantity) => {
    try {
      await axios.put(
        `${API}/api/cart/${id}`,
        {
          quantity: quantity + 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchCart();
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  const decreaseQty = async (id, quantity) => {
    if (quantity <= 1) return;

    try {
      await axios.put(
        `${API}/api/cart/${id}`,
        {
          quantity: quantity - 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchCart();
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  const removeItem = async (id) => {
    try {
      await axios.delete(`${API}/api/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCart();
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  const totalPrice = cartItems.reduce((total, item) => {
    const price =
      item.product?.basePrice ||
      item.product?.price ||
      item.product?.sellingPrice ||
      0;

    return total + price * item.quantity;
  }, 0);

  return (
    <div className="cart-page">
      <div className="container">
        <h2 className="cart-title">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <img src="/assets/img/logo/empty-cart.png" alt="" />
            <h3>Your Cart is Empty</h3>

            <Link to="/profiles" className="continue-shopping-btn">
              <i className="fa-solid fa-bag-shopping"></i>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-wrapper">
            <div className="cart-items">
              {cartItems.map((item) => {
                const product = item.product || {};

                const image =
                  product.mainImage || product.image || product.thumbnail || "";

                const name =
                  product.productName ||
                  product.name ||
                  product.title ||
                  "Product";

                const price =
                  product.basePrice ||
                  product.price ||
                  product.sellingPrice ||
                  0;

                return (
                  <div className="cart-card" key={item._id}>
                    <div className="cart-img">
                      <img
                        src={`http://localhost:5000/uploads/products/${item.product.mainImage}`}
                        alt={item.product.productName}
                      />
                    </div>

                    <div className="cart-info">
                      <h4>{name}</h4>

                      <p>₹{price}</p>

                      <div className="qty-box">
                        <button
                          onClick={() => decreaseQty(item._id, item.quantity)}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => increaseQty(item._id, item.quantity)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-action">
                      <h5>₹{price * item.quantity}</h5>

                      <button
                        className="remove-btn"
                        onClick={() => removeItem(item._id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Total</span>

                <span>₹{totalPrice}</span>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;

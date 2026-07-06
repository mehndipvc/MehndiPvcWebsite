import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const API = "http://localhost:5000";

const Checkout = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("userToken");

  const [cartItems, setCartItems] = useState([]);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    note: "",
  });

  useEffect(() => {
    fetchCart();
    fetchProfile();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`${API}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCartItems(res.data.cart);
    } catch (err) {
      console.log(err);
    }
  };

  const total = cartItems.reduce((sum, item) => {
    const price =
      item.product.basePrice ||
      item.product.price ||
      item.product.sellingPrice ||
      0;

    return sum + price * item.quantity;
  }, 0);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async () => {
    try {
      setLoading(true);

      const res = await axios.post(`${API}/api/orders/checkout`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        navigate("/success");
      }
    } catch (err) {
      alert(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    const res = await axios.get(`${API}/api/users/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const user = res.data.user;

    setForm({
      fullName: user.name || "",
      email: user.email || "",
      phone: user.mobile || "",
      city: user.city || "",
      address: user.address || "",
      note: "",
    });
  };
  return (
    <section className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h2>Checkout</h2>
          <p>Complete your booking in just a few steps</p>
        </div>

        <div className="checkout-wrapper">
          <div className="checkout-left">
            <div className="checkout-card">
              <h4>Billing Information</h4>

              <div className="form-row">
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>

              <textarea
                rows="4"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <div className="checkout-card">
              <h4>Additional Notes</h4>

              <textarea
                rows="5"
                name="note"
                value={form.note}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="checkout-right">
            <div className="checkout-summary">
              <h4>Order Summary</h4>

              {cartItems.map((item) => {
                const price =
                  item.product.basePrice ||
                  item.product.price ||
                  item.product.sellingPrice ||
                  0;

                return (
                  <div className="summary-product" key={item._id}>
                    <img
                      src={`http://localhost:5000/uploads/products/${item.product.mainImage}`}
                      alt=""
                    />

                    <div>
                      <h5>{item.product.productName}</h5>

                      <span>Qty : {item.quantity}</span>
                    </div>

                    <strong>₹{price * item.quantity}</strong>
                  </div>
                );
              })}

              <div className="coupon-box">
                <input type="text" placeholder="Coupon Code" />

                <button>Apply</button>
              </div>

              <div className="price-list">
                <div>
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>

                <div>
                  <span>Discount</span>
                  <span>- ₹0</span>
                </div>

                <div className="grand-total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                className="place-order-btn"
                onClick={placeOrder}
                disabled={loading}
              >
                {loading ? "Placing..." : "Place Order"}
              </button>

              <div className="secure-payment">
                <h4>
                  <i className="fa-solid fa-shield-halved"></i>
                  100% Secure Payment
                </h4>

                <div className="payment-icons">
                  <i className="fa-brands fa-cc-visa"></i>

                  <i className="fa-brands fa-cc-mastercard"></i>

                  <i className="fa-brands fa-cc-paypal"></i>

                  <i className="fa-solid fa-credit-card"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;

import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const Success = () => {
  return (
    <section className="order-success-page">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">
            <FaCheckCircle />
          </div>

          <h2>Order Placed Successfully!</h2>

          <p>Thank you for choosing us.</p>

          <h4>🎉 Mehndi Team will contact you shortly.</h4>

          <div className="success-btns">
            <Link to="/" className="home-btn">
              Continue Shopping
            </Link>

            <Link to="/my-orders" className="order-btn">
              My Orders
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Success;

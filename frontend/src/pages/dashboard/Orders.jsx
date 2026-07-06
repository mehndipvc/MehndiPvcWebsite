import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function DashboardOrders() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("userToken");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API}/api/orders/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard-card">
      <h3>My Orders</h3>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h4>No Orders Found</h4>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-top">
              <div>
                <strong>Order ID</strong>

                <p>#{order._id.slice(-8).toUpperCase()}</p>
              </div>

              <div>
                <strong>Date</strong>

                <p>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>

              <div>
                <strong>Status</strong>

                <span className={`status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div>
                <strong>Total</strong>

                <p>₹{order.total}</p>
              </div>
            </div>

            <div className="order-products">
              {order.items.map((item) => (
                <div className="order-product" key={item._id}>
                  <img
                    src={`http://localhost:5000/uploads/products/${item.product.mainImage}`}
                    alt=""
                  />

                  <div>
                    <h5>{item.product.productName}</h5>

                    <small>Qty : {item.quantity}</small>
                  </div>

                  <strong>₹{item.price}</strong>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

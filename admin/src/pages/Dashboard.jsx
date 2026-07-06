import {
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaRupeeSign,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
function Dashboard() {
  return (
    <div className="dashboard">
      {" "}
      <div className="page-title">
        {" "}
        <div>
          {" "}
          <h2>Dashboard</h2> <p>Welcome back, Administrator 👋</p>{" "}
        </div>{" "}
      </div>{" "}
      {/* Statistics */}{" "}
      <div className="stats-grid">
        {" "}
        <div className="stat-card">
          {" "}
          <div className="card-icon red">
            {" "}
            <FaBoxOpen />{" "}
          </div>{" "}
          <div className="card-content">
            {" "}
            <span>Total Products</span> <h3>128</h3>{" "}
            <small className="up">
              {" "}
              <FaArrowUp /> 12% This Month{" "}
            </small>{" "}
          </div>{" "}
        </div>{" "}
        <div className="stat-card">
          {" "}
          <div className="card-icon blue">
            {" "}
            <FaShoppingCart />{" "}
          </div>{" "}
          <div className="card-content">
            {" "}
            <span>Total Orders</span> <h3>86</h3>{" "}
            <small className="up">
              {" "}
              <FaArrowUp /> 8% This Week{" "}
            </small>{" "}
          </div>{" "}
        </div>{" "}
        <div className="stat-card">
          {" "}
          <div className="card-icon green">
            {" "}
            <FaRupeeSign />{" "}
          </div>{" "}
          <div className="card-content">
            {" "}
            <span>Total Revenue</span> <h3>₹8.25L</h3>{" "}
            <small className="up">
              {" "}
              <FaArrowUp /> 22% Growth{" "}
            </small>{" "}
          </div>{" "}
        </div>{" "}
        <div className="stat-card">
          {" "}
          <div className="card-icon orange">
            {" "}
            <FaUsers />{" "}
          </div>{" "}
          <div className="card-content">
            {" "}
            <span>Total Users</span> <h3>312</h3>{" "}
            <small className="down">
              {" "}
              <FaArrowDown /> 3% Last Week{" "}
            </small>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Bottom Section */}{" "}
      <div className="dashboard-grid">
        {" "}
        {/* Recent Orders */}{" "}
        <div className="dashboard-card">
          {" "}
          <h3>Recent Orders</h3>{" "}
          <table>
            {" "}
            <thead>
              {" "}
              <tr>
                {" "}
                <th>Order</th> <th>Customer</th> <th>Status</th>{" "}
                <th>Amount</th>{" "}
              </tr>{" "}
            </thead>{" "}
            <tbody>
              {" "}
              <tr>
                {" "}
                <td>#1001</td> <td>Rahul</td>{" "}
                <td>
                  {" "}
                  <span className="badge completed"> Completed </span>{" "}
                </td>{" "}
                <td>₹22,000</td>{" "}
              </tr>{" "}
              <tr>
                {" "}
                <td>#1002</td> <td>John</td>{" "}
                <td>
                  {" "}
                  <span className="badge pending"> Pending </span>{" "}
                </td>{" "}
                <td>₹16,000</td>{" "}
              </tr>{" "}
              <tr>
                {" "}
                <td>#1003</td> <td>Amit</td>{" "}
                <td>
                  {" "}
                  <span className="badge completed"> Completed </span>{" "}
                </td>{" "}
                <td>₹30,500</td>{" "}
              </tr>{" "}
            </tbody>{" "}
          </table>{" "}
        </div>{" "}
        {/* Activity */}{" "}
        <div className="dashboard-card">
          {" "}
          <h3>Recent Activity</h3>{" "}
          <ul className="activity-list">
            {" "}
            <li>✅ New Product Added</li> <li>📦 Order #1005 Completed</li>{" "}
            <li>👤 New User Registered</li> <li>📝 Blog Published</li>{" "}
            <li>💰 Payment Received</li>{" "}
          </ul>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export default Dashboard;

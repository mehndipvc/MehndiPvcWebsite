import { Link, Outlet, useLocation } from "react-router-dom";
import {
  FaUser,
  FaShoppingBag,
  FaMapMarkerAlt,
  FaHeart,
  FaSignOutAlt,
} from "react-icons/fa";

const UserDashboard = () => {
  const location = useLocation();

  const menus = [
    {
      name: "My Profile",
      icon: <FaUser />,
      path: "/dashboard/profile",
    },
    {
      name: "My Orders",
      icon: <FaShoppingBag />,
      path: "/dashboard/orders",
    },
    {
      name: "My Address",
      icon: <FaMapMarkerAlt />,
      path: "/dashboard/address",
    },
    {
      name: "Wishlist",
      icon: <FaHeart />,
      path: "/dashboard/wishlist",
    },
  ];

  const logout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <section className="user-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h2>My Account</h2>
          <p>Manage your account, orders and addresses.</p>
        </div>

        <div className="dashboard-wrapper">
          <div className="dashboard-sidebar">
            <div className="user-card">
              <div className="avatar">
                <i className="fa-solid fa-user"></i>
              </div>

              <h4>Welcome</h4>

              <p>Customer Dashboard</p>
            </div>

            {menus.map((menu) => (
              <Link
                key={menu.path}
                to={menu.path}
                className={
                  location.pathname === menu.path
                    ? "dashboard-menu active"
                    : "dashboard-menu"
                }
              >
                {menu.icon}
                <span>{menu.name}</span>
              </Link>
            ))}

            <button className="dashboard-menu logout-btn" onClick={logout}>
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>

          <div className="dashboard-content">
            <Outlet />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserDashboard;

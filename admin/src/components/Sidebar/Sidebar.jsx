import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaThLarge,
  FaBoxOpen,
  FaImages,
  FaBlog,
  FaShoppingCart,
  FaUsers,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function Sidebar({ collapsed, setCollapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-top">
        <div className="logo">
          <div className="logo-icon">G</div>

          {!collapsed && (
            <div className="logo-text">
              <h2>GEOVISTA</h2>
              <span>Admin Panel</span>
            </div>
          )}
        </div>

      </div>

      <div className="menu">
        <NavLink to="/dashboard">
          <FaTachometerAlt />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink to="/category">
          <FaThLarge />
          {!collapsed && <span>Category</span>}
        </NavLink>

        <NavLink to="/product">
          <FaBoxOpen />
          {!collapsed && <span>Products</span>}
        </NavLink>

        <NavLink to="/offer">
          <FaBoxOpen />
          {!collapsed && <span>Offers</span>}
        </NavLink>

        <NavLink to="/gallery">
          <FaImages />
          {!collapsed && <span>Gallery</span>}
        </NavLink>

        <NavLink to="/blog">
          <FaBlog />
          {!collapsed && <span>Blog</span>}
        </NavLink>

        <NavLink to="/orders">
          <FaShoppingCart />
          {!collapsed && <span>Orders</span>}
        </NavLink>

        <NavLink to="/users">
          <FaUsers />
          {!collapsed && <span>Users</span>}
        </NavLink>

        <NavLink to="/settings">
          <FaCog />
          {!collapsed && <span>Settings</span>}
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("adminToken");
            window.location.href = "/";
          }}
        >
          <FaSignOutAlt />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

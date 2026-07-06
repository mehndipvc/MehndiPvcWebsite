import { useState } from "react";
import {
  FaBars,
  FaBell,
  FaSearch,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt,
} from "react-icons/fa";

function Header({ toggleSidebar }) {
  const [dropdown, setDropdown] = useState(false);

  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/";
  };

  return (
    <header className="admin-header">
      <div className="header-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          <FaBars />
        </button>

        <div className="header-search">
          <FaSearch />

          <input type="text" placeholder="Search..." />
        </div>
      </div>

      <div className="header-right">
        <button className="notification-btn">
          <FaBell />

          <span>3</span>
        </button>

        <div className="profile-area" onClick={() => setDropdown(!dropdown)}>
          <FaUserCircle className="profile-icon" />

          <div>
            <h4>Admin</h4>

            <small>Administrator</small>
          </div>

          <FaChevronDown className="down" />

          {dropdown && (
            <div className="profile-dropdown">
              <button>
                <FaUserCircle />
                Profile
              </button>

              <button onClick={logout}>
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;

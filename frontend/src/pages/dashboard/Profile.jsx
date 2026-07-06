import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function DashboardProfile() {
  const [user, setUser] = useState({});

  const token = localStorage.getItem("userToken");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API}/api/users/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data.user);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard-card">
      <h3>My Profile</h3>

      <div className="profile-grid">
        <div className="profile-avatar">
          <i className="fa-solid fa-user"></i>
        </div>

        <div className="profile-details">
          <div className="profile-row">
            <label>Full Name</label>
            <p>{user.name}</p>
          </div>

          <div className="profile-row">
            <label>Email</label>
            <p>{user.email}</p>
          </div>

          <div className="profile-row">
            <label>Phone</label>
            <p>{user.mobile}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

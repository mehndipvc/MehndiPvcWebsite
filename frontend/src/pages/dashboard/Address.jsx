import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API = "http://localhost:5000";

export default function DashboardAddress() {
  const token = localStorage.getItem("userToken");

  const [form, setForm] = useState({
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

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

      setForm({
        address: res.data.user.address || "",
        city: res.data.user.city || "",
        state: res.data.user.state || "",
        pincode: res.data.user.pincode || "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveAddress = async () => {
    try {
      const res = await axios.put(`${API}/api/users/address`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="dashboard-card">
      <h3>My Address</h3>

      <div className="address-form">
        <textarea
          rows="4"
          name="address"
          placeholder="Complete Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
        />

        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <button onClick={saveAddress}>Save Address</button>
      </div>
    </div>
  );
}

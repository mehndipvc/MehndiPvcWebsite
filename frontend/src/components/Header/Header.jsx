import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../../context/CartContext";

function Header() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/category");

      setCategories(
        Array.isArray(res.data) ? res.data : res.data.categories || [],
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.append("search", search.trim());
    }

    if (category !== "all") {
      params.append("category", category);
    }

    navigate(`/products?${params.toString()}`);
  };
  const handleProfileClick = () => {
    const token = localStorage.getItem("userToken");

    if (token) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };
  return (
    <header className="main-header">
      <div className="container header-row">
        {/* Logo */}

        <Link to="/" className="logo">
          <img src="/assets/img/logo/logo.webp" alt="Logo" />
        </Link>

        {/* Search */}

        <div className="search-box" id="Dsearchbox">
          <input
            type="text"
            placeholder="Search products, color & more..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>

            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.category_name}
              </option>
            ))}
          </select>

          <button onClick={handleSearch}>
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
        <div className="mobile-search-row">
        

          <div className="search-box" id="mSearchbox">
            <input
              type="text"
              placeholder="Search products, color & more..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />

            <button onClick={handleSearch}>
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>
        </div>
        {/* Icons */}

        <div className="header-icons">
          <div className="icon-box">
            <div className="circle">
              <i className="fa-solid fa-store"></i>
            </div>
            <span>Stores</span>
          </div>

          <div
            className="icon-box"
            onClick={handleProfileClick}
            style={{ cursor: "pointer" }}
          >
            <div className="circle">
              <i className="fa-regular fa-user"></i>
            </div>

            <span>
              {localStorage.getItem("userToken") ? "My Account" : "Login"}
            </span>
          </div>

          <div className="icon-box">
            <div className="circle">
              <i className="fa-regular fa-heart"></i>
              <small>0</small>
            </div>
            <span>Wishlist</span>
          </div>

          <Link to="/cart" className="icon-box">
            <div className="circle">
              <i className="fa-solid fa-cart-shopping"></i>
              <small>{cartCount}</small>
            </div>

            <span>Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;

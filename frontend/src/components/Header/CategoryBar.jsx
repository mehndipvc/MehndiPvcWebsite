import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import axios from "axios";

function CategoryBar() {
  const [categories, setCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/category/placement/Menubar"
      );

      const data = (res.data.categories || res.data)
        .filter(
          (category) =>
            category.category_icon &&
            category.category_icon.trim() !== ""
        )
        .sort((a, b) => a._id.localeCompare(b._id))
        .slice(0, 10);

      setCategories(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      {/* Desktop */}
      <div className="category-bar desktop-category">
        <div className="container categories">
          {categories.map((category) => (
            <Link
              key={category._id}
              to={`/products?category=${category._id}`}
              className="category-item"
            >
              <span
                dangerouslySetInnerHTML={{
                  __html: category.category_icon,
                }}
              />
              <span>{category.category_name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="mobile-category-bar">
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(true)}x
        >
          <FaBars />
        </button>
      </div>

      <div
        className={`mobile-sidebar ${
          menuOpen ? "show-sidebar" : ""
        }`}
      >
        <div className="sidebar-header">
          <h3>Categories</h3>
          <button
            onClick={() => setMenuOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        {categories.map((category) => (
          <Link
            key={category._id}
            to={`/products?category=${category._id}`}
            className="sidebar-item"
            onClick={() => setMenuOpen(false)}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: category.category_icon,
              }}
            />
            <span>{category.category_name}</span>
          </Link>
        ))}
      </div>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

export default CategoryBar;
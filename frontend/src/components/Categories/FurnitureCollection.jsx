import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function FurnitureCollection() {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products/latest");
      console.log(res.data);

      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Dynamic Categories
  const categories = useMemo(() => {
    const map = new Map();

    products.forEach((item) => {
      if (item.category) {
        map.set(item.category._id, item.category);
      }
    });

    return [...map.values()];
  }, [products]);

  // Filter Products
  const filteredProducts =
    activeTab === "all"
      ? products
      : products.filter(
          (item) => item.category && item.category._id === activeTab,
        );

  return (
    <section className="category-section">
      <div className="section-header">
        <h2>PVC Furniture Collection</h2>
      </div>

      {/* Category Tabs */}

      <div className="category-tabs">
        <button
          className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
          onClick={() => setActiveTab("all")}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category._id}
            className={`tab-btn ${activeTab === category._id ? "active" : ""}`}
            onClick={() => setActiveTab(category._id)}
          >
            {category.category_name}
          </button>
        ))}
      </div>

      {/* Product Cards */}

      <div className="service-section">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <Link
              to={`/product/${item.slug}`}
              className="service-card"
              key={item._id}
            >
              <div className="service-card" key={item._id}>
                <div className="service-image">
                  <img
                    src={`http://localhost:5000/uploads/products/${item.mainImage}`}
                    alt={item.productName}
                  />
                </div>

                <h3>
                  {item.productName.length > 26
                    ? item.productName.substring(0, 15) + "..."
                    : item.productName}
                </h3>
              </div>
            </Link>
          ))
        ) : (
          <div
            style={{
              width: "100%",
              textAlign: "center",
              padding: "40px 0",
            }}
          >
            <h3>No Products Found</h3>
          </div>
        )}
      </div>
    </section>
  );
}

export default FurnitureCollection;

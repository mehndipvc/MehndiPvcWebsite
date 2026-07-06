import { useEffect, useState } from "react";
import axios from "axios";

function ProductSidebar({ filters, setFilters }) {
  const [categories, setCategories] = useState([]);

  // Database Price Range
  const [priceRange, setPriceRange] = useState({
    min: 0,
    max: 0,
  });

  // User Selected Price
  const [selectedPrice, setSelectedPrice] = useState({
    min: "",
    max: "",
  });

  useEffect(() => {
    loadSidebar();
  }, []);

  const loadSidebar = async () => {
    try {
      // Categories
      const categoryRes = await axios.get(
        "http://localhost:5000/api/category/",
      );

      setCategories(
        Array.isArray(categoryRes.data)
          ? categoryRes.data
          : categoryRes.data.categories || [],
      );

      // Product Price Range
      const productRes = await axios.get(
        "http://localhost:5000/api/products/webgetproduct",
      );

      if (productRes.data.success) {
        const min = productRes.data.minPrice;
        const max = productRes.data.maxPrice;

        setPriceRange({
          min,
          max,
        });

        setSelectedPrice({
          min,
          max,
        });

        // Initially don't filter by price
        setFilters((prev) => ({
          ...prev,
          minPrice: "",
          maxPrice: "",
        }));
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <aside className="product-sidebar">
      {/* Search */}

      <div className="filter-box">
        <h4>Search</h4>

        <input
          type="text"
          className="filter-input"
          placeholder="Search Product..."
          value={filters.search}
          onChange={(e) =>
            setFilters({
              ...filters,
              search: e.target.value,
              page: 1,
            })
          }
        />
      </div>

      {/* Categories */}

      <div className="filter-box">
        <h4>Categories</h4>

        <select
          className="filter-input"
          value={filters.category}
          onChange={(e) =>
            setFilters({
              ...filters,
              category: e.target.value,
              page: 1,
            })
          }
        >
          <option value="all">All Categories</option>

          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.category_name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Filter */}

      <div className="filter-box">
        <h4>Price Range</h4>

        <div className="price-inputs">
          <div className="price-item">
            <label>Min Price</label>

            <input
              type="number"
              className="filter-input"
              min={priceRange.min}
              max={priceRange.max}
              value={selectedPrice.min}
              onChange={(e) => {
                const value = e.target.value;

                setSelectedPrice((prev) => ({
                  ...prev,
                  min: value,
                }));

                setFilters({
                  ...filters,
                  minPrice: value,
                  page: 1,
                });
              }}
            />
          </div>

          <div className="price-item">
            <label>Max Price</label>

            <input
              type="number"
              className="filter-input"
              min={priceRange.min}
              max={priceRange.max}
              value={selectedPrice.max}
              onChange={(e) => {
                const value = e.target.value;

                setSelectedPrice((prev) => ({
                  ...prev,
                  max: value,
                }));

                setFilters({
                  ...filters,
                  maxPrice: value,
                  page: 1,
                });
              }}
            />
          </div>
        </div>

        <div className="price-range-text">
          ₹{Number(priceRange.min).toLocaleString("en-IN")}
          {" - "}₹{Number(priceRange.max).toLocaleString("en-IN")}
        </div>
      </div>

      {/* Sort */}

      <div className="filter-box">
        <h4>Sort By</h4>

        <select
          className="filter-input"
          value={filters.sort}
          onChange={(e) =>
            setFilters({
              ...filters,
              sort: e.target.value,
              page: 1,
            })
          }
        >
          <option value="">Newest</option>

          <option value="oldest">Oldest</option>

          <option value="price-low">Price Low to High</option>

          <option value="price-high">Price High to Low</option>

          <option value="name">Product Name</option>
        </select>
      </div>
      {/* Clear Filters */}

      <div className="filter-box">
        <button
          className="clear-filter-btn"
          onClick={() => {
            setSelectedPrice({
              min: priceRange.min,
              max: priceRange.max,
            });

            setFilters({
              search: "",
              category: "all",
              minPrice: "",
              maxPrice: "",
              sort: "",
              page: 1,
            });
          }}
        >
          Clear All Filters
        </button>
      </div>
    </aside>
  );
}

export default ProductSidebar;

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

import ProductSidebar from "../components/Products/ProductSidebar";
import ProductGrid from "../components/Products/ProductGrid";

function Products() {
  const [searchParams] = useSearchParams();

  const categoryId = searchParams.get("category") || "all";

  const [loading, setLoading] = useState(true);

  const [products, setProducts] = useState([]);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
  });

  const [filters, setFilters] = useState({
    page: 1,
    limit: 12,
    search: "",
    category: categoryId,
    minPrice: "",
    maxPrice: "",
    sort: "",
  });

  // URL category change হলে filter update হবে
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      page: 1,
      category: categoryId,
    }));
  }, [categoryId]);

  // Filter change হলে API call হবে
  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/products/webgetproduct",
        {
          params: filters,
        }
      );

      if (res.data.success) {
        setProducts(res.data.products);

        setPagination({
          currentPage: res.data.currentPage,
          totalPages: res.data.totalPages,
          totalProducts: res.data.totalProducts,
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Banner */}

      <section className="product-banner">
        <div className="product-banner-overlay"></div>

        <div className="container">
          <div className="product-banner-content">
            <h1>Our Products</h1>

            <p>
              Discover Premium PVC Furniture & Interior Solutions For Every
              Space
            </p>

            <div className="breadcrumb">Home / Products</div>
          </div>
        </div>
      </section>

      {/* Product Listing */}

      <section className="product-page">
        <div className="container-fluid">
          <div className="product-layout">
            <ProductSidebar
              filters={filters}
              setFilters={setFilters}
            />

            <ProductGrid
              loading={loading}
              products={products}
              pagination={pagination}
              filters={filters}
              setFilters={setFilters}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Products;
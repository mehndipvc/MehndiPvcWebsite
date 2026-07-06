import { Link } from "react-router-dom";

function ProductGrid({ loading, products, pagination, filters, setFilters }) {
  if (loading) {
    return (
      <div className="product-grid">
        <div className="loading-box">Loading Products...</div>
      </div>
    );
  }
  

  return (
    <div className="product-wrapp">
      <div className="product-grid">
        {products.length > 0 ? (
          products.map((item) => (
            <div className="product-card" key={item._id}>
              <Link to={`/product/${item.slug}`}>
                <div className="product-image">
                  <img
                    src={`http://localhost:5000/uploads/products/${item.mainImage}`}
                    alt={item.productName}
                  />

                  {item.discount > 0 && (
                    <span className="offer-badge">{item.discount}% OFF</span>
                  )}
                </div>

                <div className="product-content">
                  <h3>
                    {item.productName?.length > 26
                      ? item.productName.substring(0, 26) + "..."
                      : item.productName}
                  </h3>

                  <div className="price-box">
                    <span className="price">
                      ₹{Number(item.offerPrice).toLocaleString("en-IN")}
                    </span>

                    {item.discount > 0 && (
                      <>
                        <span className="old-price">
                          ₹{Number(item.basePrice).toLocaleString("en-IN")}
                        </span>

                        <span className="discount">Save {item.discount}%</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <div className="no-product">No Products Found</div>
        )}
      </div>

      {/* Pagination */}

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={pagination.currentPage === 1}
            onClick={() =>
              setFilters({
                ...filters,
                page: filters.page - 1,
              })
            }
          >
            Prev
          </button>

          {Array.from(
            {
              length: pagination.totalPages,
            },
            (_, i) => (
              <button
                key={i}
                className={pagination.currentPage === i + 1 ? "active" : ""}
                onClick={() =>
                  setFilters({
                    ...filters,
                    page: i + 1,
                  })
                }
              >
                {i + 1}
              </button>
            ),
          )}

          <button
            disabled={pagination.currentPage === pagination.totalPages}
            onClick={() =>
              setFilters({
                ...filters,
                page: filters.page + 1,
              })
            }
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductGrid;

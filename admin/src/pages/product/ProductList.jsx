import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/api/products");

      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    const result = await Swal.fire({
      title: "Delete Product?",
      text: "You won't be able to recover this product.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6a26e6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/products/${id}`,
      );

      if (res.data.success) {
        Swal.fire({
          icon: "success",
          title: "Deleted",
          text: res.data.message,
          timer: 1500,
          showConfirmButton: false,
        });

        getProducts();
      }
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to delete product.",
      });
    }
  };

  return (
    <div className="product-page">
      <div className="page-header">
        <div>
          <h2>Products List</h2>
        </div>

        <Link to="/product/create" className="add-btn">
          <FaPlus />
          <span>Add Product</span>
        </Link>
      </div>

      <div className="table-card">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th width="140">Action</th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ? (
                products.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>

                    <td>
                      <img
                        src={`http://localhost:5000/uploads/products/${item.mainImage}`}
                        alt={item.productName}
                        width="70"
                        height="45"
                        style={{
                          objectFit: "cover",
                          borderRadius: "6px",
                        }}
                      />
                    </td>

                    <td>{item.productName}</td>

                    <td>{item.category?.category_name}</td>

                    <td>₹ {item.basePrice}</td>

                    <td>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                        }}
                      >
                        <Link
                          to={`/product/edit/${item._id}`}
                          className="edit-btn"
                        >
                          <FaEdit />
                        </Link>

                        <button
                          className="delete-btn"
                          onClick={() => deleteProduct(item._id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    style={{
                      textAlign: "center",
                      padding: "20px",
                    }}
                  >
                    No Products Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

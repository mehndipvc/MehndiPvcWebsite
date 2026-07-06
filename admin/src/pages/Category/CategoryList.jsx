import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
} from "react-icons/fa";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadCategory = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/category"
      );

      setCategories(res.data);
    } catch (err) {
      toast.error("Failed to load categories");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadCategory();
  }, []);

  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/category/${id}`
      );

      toast.success(res.data.message);

      loadCategory();
    } catch {
      toast.error("Delete Failed");
    }
  };

  const filtered = categories.filter((item) =>
    item.category_name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">

      <div className="page-header">

        <div>

          <h2>Category Management</h2>

        </div>

        <Link
          to="/category/create"
          className="add-btn"
        >
          <FaPlus />
          Add Category
        </Link>

      </div>

      <div className="table-card">

        <div className="table-top">

          <div className="search-box">

            <FaSearch />

            <input
              type="text"
              placeholder="Search Category..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        <table>

          <thead>

            <tr>

              <th>#</th>

              <th>Image</th>

              <th>Name</th>

              <th>Icon</th>

              <th>Placement</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td colSpan="7">
                  Loading...
                </td>

              </tr>

            ) : filtered.length === 0 ? (

              <tr>

                <td colSpan="7">
                  No Category Found
                </td>

              </tr>

            ) : (

              filtered.map((item, index) => (

                <tr key={item._id}>

                  <td>{index + 1}</td>

                  <td>

                    <img
                      className="table-image"
                      src={`http://localhost:5000/uploads/category/${item.image}`}
                      alt=""
                    />

                  </td>

                  <td>{item.category_name}</td>

                  <td>{item.category_icon}</td>

                  <td>

                    {item.placement.join(", ")}

                  </td>

                  <td>

                    {item.status ? (

                      <span className="status active">
                        Active
                      </span>

                    ) : (

                      <span className="status inactive">
                        Inactive
                      </span>

                    )}

                  </td>

                  <td>

                    <Link
                      to={`/category/edit/${item._id}`}
                      className="edit-btn"
                    >
                      <FaEdit />
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteCategory(item._id)
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default CategoryList;
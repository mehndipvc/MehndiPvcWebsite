import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

export default function OfferList() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  useEffect(() => {
    getOffers();
  }, []);

  const getOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers");

      if (res.data.success) {
        setOffers(res.data.offers);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Delete

  const deleteOffer = async (id) => {
    if (!window.confirm("Delete this offer?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/offers/${id}`);

      if (res.data.success) {
        toast.success(res.data.message);

        getOffers();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete Failed");
    }
  };

  // Search

  const filtered = offers.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="offer-page">
      <div className="page-header">
        <div>
          <h2>Offer Management</h2>
          <p>Manage all offers</p>
        </div>

        <Link to="/offer/create" className="add-btn">
          <FaPlus />
          Create Offer
        </Link>
      </div>

      <div className="table-card">
        <div className="table-top">
          <div className="search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search Offer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="offer-table">
            <thead>
              <tr>
                <th>#</th>

                <th>Banner</th>

                <th>Title</th>

                <th>Scope</th>

                <th>Type</th>

                <th>Value</th>

                <th>Start</th>

                <th>End</th>

                <th>Status</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>

                    <td>
                      {item.banner ? (
                        <img
                          src={`http://localhost:5000/uploads/offers/${item.banner}`}
                          alt={item.title}
                          className="offer-banner"
                        />
                      ) : (
                        <span>No Image</span>
                      )}
                    </td>

                    <td>{item.title}</td>

                    <td>
                      <span
                        className={`scope-badge ${
                          item.offerScope === "product" ? "product" : "category"
                        }`}
                      >
                        {item.offerScope}
                      </span>
                    </td>

                    <td>
                      {item.offerType === "percentage" ? "Percentage" : "Fixed"}
                    </td>

                    <td>
                      {item.offerType === "percentage"
                        ? `${item.offerValue}%`
                        : `₹ ${item.offerValue}`}
                    </td>

                    <td>{new Date(item.startDate).toLocaleDateString()}</td>

                    <td>{new Date(item.endDate).toLocaleDateString()}</td>

                    <td>
                      {item.status ? (
                        <span className="status active">Active</span>
                      ) : (
                        <span className="status inactive">Inactive</span>
                      )}
                    </td>

                    <td>
                      <Link to={`/offer/edit/${item._id}`} className="edit-btn">
                        <FaEdit />
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() => deleteOffer(item._id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10">No Offer Found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

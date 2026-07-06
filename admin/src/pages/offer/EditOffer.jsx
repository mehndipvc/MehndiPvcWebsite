import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";

export default function EditOffer() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [preview, setPreview] = useState("");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    offerType: "percentage",
    offerScope: "product",
    offerValue: "",
    description: "",
    startDate: "",
    endDate: "",
    status: true,
    banner: null,

    productIds: [],
    categoryIds: [],
  });

  useEffect(() => {
    getOffer();
  }, []);

  useEffect(() => {
    if (formData.offerScope === "category") {
      fetchCategories();
    } else {
      fetchProducts();
    }
  }, [formData.offerScope]);

  useEffect(() => {
    if (formData.offerScope === "product" && products.length) {
      setSelectedItems(
        products.filter((item) => formData.productIds.includes(item.value)),
      );
    }

    if (formData.offerScope === "category" && categories.length) {
      setSelectedItems(
        categories.filter((item) => formData.categoryIds.includes(item.value)),
      );
    }
  }, [
    products,
    categories,
    formData.productIds,
    formData.categoryIds,
    formData.offerScope,
  ]);

  // =======================
  // Get Single Offer
  // =======================

  const getOffer = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/offers/${id}`);

      if (res.data.success) {
        const offer = res.data.offer;

        setFormData({
          title: offer.title || "",
          offerType: offer.offerType || "percentage",
          offerScope: offer.offerScope || "product",
          offerValue: offer.offerValue || "",
          description: offer.description || "",
          startDate: offer.startDate?.substring(0, 10) || "",
          endDate: offer.endDate?.substring(0, 10) || "",
          status: offer.status,
          banner: null,

          productIds: offer.productIds || [],
          categoryIds: offer.categoryIds || [],
        });

        if (offer.banner) {
          setPreview(`http://localhost:5000/uploads/offers/${offer.banner}`);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  // =======================
  // Handle Change
  // =======================

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // =======================
  // Banner Upload
  // =======================

  const handleBanner = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));

    setFormData((prev) => ({
      ...prev,
      banner: file,
    }));
  };

  // =======================
  // Submit
  // =======================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const form = new FormData();

      form.append("title", formData.title);
      form.append("offerType", formData.offerType);
      form.append("offerScope", formData.offerScope);
      form.append("offerValue", formData.offerValue);
      form.append("description", formData.description);
      form.append("startDate", formData.startDate);
      form.append("endDate", formData.endDate);
      form.append("status", formData.status);

      form.append("productIds", JSON.stringify(formData.productIds));

      form.append("categoryIds", JSON.stringify(formData.categoryIds));

      if (formData.banner instanceof File) {
        form.append("banner", formData.banner);
      }

      const res = await axios.put(
        `http://localhost:5000/api/offers/${id}`,
        form,
      );

      if (res.data.success) {
        toast.success(res.data.message);

        navigate("/offer");
      }
    } catch (err) {
      console.log(err);

      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  const fetchCategories = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/offers/all-categories",
    );

    setCategories(
      res.data.categories.map((item) => ({
        value: item._id,
        label: item.category_name,
      })),
    );
  };

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");

    setProducts(
      res.data.products.map((item) => ({
        value: item._id,
        label: item.productName,
      })),
    );
  };
  return (
    <div className="offer-page">
      <div className="page-header">
        <div>
          <h2>Edit Offer</h2>
          <p>Update existing offer</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="offer-grid">
          {/* Left */}

          <div className="offer-left">
            <div className="card">
              <div className="card-header">
                <h4>Offer Information</h4>
              </div>

              <div className="card-body">
                {/* Title */}

                <div className="form-group">
                  <label>Offer Title</label>

                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Summer Sale"
                  />
                </div>

                {/* Offer Type */}

                <div className="form-group">
                  <label>Offer Type</label>

                  <select
                    name="offerType"
                    className="form-control"
                    value={formData.offerType}
                    onChange={handleChange}
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>

                {/* Offer Scope */}

                <div className="form-group">
                  <label>Offer Scope</label>

                  <select
                    name="offerScope"
                    className="form-control"
                    value={formData.offerScope}
                    onChange={handleChange}
                  >
                    <option value="product">Product Offer</option>
                    <option value="category">Category Offer</option>
                  </select>
                </div>

                {/* Product / Category */}

                <div className="form-group">
                  <label>
                    {formData.offerScope === "category"
                      ? "Select Categories"
                      : "Select Products"}
                  </label>

                  <Select
                    isMulti
                    options={
                      formData.offerScope === "category" ? categories : products
                    }
                    value={selectedItems}
                    onChange={(selected) => {
                      setSelectedItems(selected || []);

                      if (formData.offerScope === "product") {
                        setFormData((prev) => ({
                          ...prev,
                          productIds: selected
                            ? selected.map((item) => item.value)
                            : [],
                          categoryIds: [],
                        }));
                      } else {
                        setFormData((prev) => ({
                          ...prev,
                          categoryIds: selected
                            ? selected.map((item) => item.value)
                            : [],
                          productIds: [],
                        }));
                      }
                    }}
                    placeholder={
                      formData.offerScope === "category"
                        ? "Select Categories"
                        : "Select Products"
                    }
                  />
                </div>

                {/* Offer Value */}

                <div className="form-group">
                  <label>Offer Value</label>

                  <input
                    type="number"
                    name="offerValue"
                    className="form-control"
                    value={formData.offerValue}
                    onChange={handleChange}
                    placeholder="20"
                  />
                </div>

                {/* Description */}

                <div className="form-group">
                  <label>Description</label>

                  <textarea
                    rows="5"
                    name="description"
                    className="form-control"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right */}

          <div className="offer-right">
            <div className="card">
              <div className="card-header">
                <h4>Offer Banner</h4>
              </div>

              <div className="card-body">
                <div className="banner-preview">
                  {preview ? (
                    <img src={preview} alt="Offer Banner" />
                  ) : (
                    <div className="no-image">No Banner Selected</div>
                  )}
                </div>

                <input type="file" accept="image/*" onChange={handleBanner} />
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h4>Date & Status</h4>
              </div>

              <div className="card-body">
                <div className="form-group">
                  <label>Start Date</label>

                  <input
                    type="date"
                    className="form-control"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>End Date</label>

                  <input
                    type="date"
                    className="form-control"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group form-checkbox">
                  <label>
                    <input
                      type="checkbox"
                      name="status"
                      className="checkbox-btn"
                      checked={formData.status}
                      onChange={handleChange}
                    />
                    &nbsp; Active
                  </label>
                </div>
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Updating..." : "Update Offer"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

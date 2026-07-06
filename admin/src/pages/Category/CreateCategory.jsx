import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Select from "react-select";
import { useNavigate } from "react-router-dom";

const placementOptions = [
  { value: "Menubar", label: "Menubar" },
  {
    value: "PVC Furniture Collection",
    label: "PVC Furniture Collection",
  },
  {
    value: "PVC Interior Solutions",
    label: "PVC Interior Solutions",
  },
  {
    value: "Special Collection",
    label: "Special Collection",
  },
];

function CreateCategory() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    category_name: "",
    category_icon: "",
    status: true,
  });

  const [placement, setPlacement] = useState([]);

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const imageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const submit = async (e) => {
    e.preventDefault();

    if (formData.category_name === "") {
      return toast.error("Category Name Required");
    }

    if (placement.length === 0) {
      return toast.error("Select Placement");
    }

    const data = new FormData();

    data.append("category_name", formData.category_name);

    data.append("category_icon", formData.category_icon);

    data.append("status", formData.status);

    data.append("placement", JSON.stringify(placement.map((x) => x.value)));

    if (image) {
      data.append("image", image);
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/api/category", data);

      toast.success(res.data.message);

      navigate("/category");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h2>Create Category</h2>
        </div>

        <button className="back-btn" onClick={() => navigate("/category")}>
          Back
        </button>
      </div>

      <div className="form-card">
        <form onSubmit={submit}>
          <div className="form-group-4">
            <div className="form-group">
              <label>Category Name</label>

              <input
                type="text"
                name="category_name"
                value={formData.category_name}
                onChange={handleChange}
                placeholder="Category Name"
              />
            </div>

            <div className="form-group">
              <label>FontAwesome Icon</label>

              <input
                type="text"
                name="category_icon"
                value={formData.category_icon}
                onChange={handleChange}
                placeholder="fa-solid fa-house"
              />
            </div>

            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value === "true",
                  })
                }
              >
                <option value={true}>Active</option>

                <option value={false}>Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Placement</label>

            <Select
              isMulti
              value={placement}
              options={placementOptions}
              onChange={setPlacement}
            />
          </div>
          <div className="form-group">
            <label>Image</label>

            <input type="file" onChange={imageChange} />
          </div>
          {preview && (
            <div className="image-preview">
              <img src={preview} alt="" />
            </div>
          )}

          <button className="save-btn" disabled={loading}>
            {loading ? "Saving..." : "Save Category"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateCategory;

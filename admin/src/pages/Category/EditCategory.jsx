import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Select from "react-select";
import { useNavigate, useParams } from "react-router-dom";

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

function EditCategory() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [preview, setPreview] = useState("");

  const [image, setImage] = useState(null);

  const [placement, setPlacement] = useState([]);

  const [formData, setFormData] = useState({
    category_name: "",
    category_icon: "",
    status: true,
  });

  useEffect(() => {
    loadCategory();
  }, []);

  const loadCategory = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/category/${id}`);

      const data = res.data;

      setFormData({
        category_name: data.category_name,
        category_icon: data.category_icon,
        status: data.status,
      });

      setPreview(`http://localhost:5000/uploads/category/${data.image}`);

      const selected = data.placement.map((item) => ({
        value: item,
        label: item,
      }));

      setPlacement(selected);
    } catch (err) {
      toast.error("Category not found");
    }
  };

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

      const res = await axios.put(
        `http://localhost:5000/api/category/${id}`,
        data,
      );

      toast.success(res.data.message);

      navigate("/category");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h2>Edit Category</h2>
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
              <label>Font Awesome Icon</label>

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
              options={placementOptions}
              value={placement}
              onChange={setPlacement}
            />
          </div>

          <div className="form-group">
            <label>Category Image</label>

            <input type="file" accept="image/*" onChange={imageChange} />
          </div>

          {preview && (
            <div className="image-preview">
              <img src={preview} alt="Preview" />
            </div>
          )}

          <button type="submit" className="save-btn" disabled={loading}>
            {loading ? "Updating..." : "Update Category"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditCategory;

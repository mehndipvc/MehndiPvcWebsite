import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Select from "react-select";
import CategoryList from "./CategoryList";

const placementOptions = [
  { value: "Menubar", label: "Menubar" },
  { value: "PVC Furniture Collection", label: "PVC Furniture Collection" },
  { value: "PVC Interior Solutions", label: "PVC Interior Solutions" },
  { value: "Special Collection", label: "Special Collection" },
];

function Category() {
  const [categoryName, setCategoryName] = useState("");
  const [categoryIcon, setCategoryIcon] = useState("");
  const [placement, setPlacement] = useState([]);
  const [status, setStatus] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const imageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const submit = async (e) => {
    e.preventDefault();

    if (categoryName === "") {
      return toast.error("Category Name Required");
    }

    const formData = new FormData();

    formData.append("category_name", categoryName);

    formData.append("category_icon", categoryIcon);

    formData.append(
      "placement",
      JSON.stringify(placement.map((item) => item.value)),
    );

    formData.append("status", status);

    if (image) {
      formData.append("image", image);
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/category",
        formData,
      );

      toast.success(res.data.message);

      setCategoryName("");
      setCategoryIcon("");
      setPlacement([]);
      setImage(null);
      setPreview("");
      setStatus(true);
      setRefresh(!refresh);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="category-page">
      <div className="page-header">
        <h2>Category Management</h2>
      </div>

      <form className="category-form" onSubmit={submit}>
        <div className="form-group">
          <label>Category Name</label>

          <input
            type="text"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Font Awesome Icon</label>

          <input
            type="text"
            placeholder="fa-solid fa-house"
            value={categoryIcon}
            onChange={(e) => setCategoryIcon(e.target.value)}
          />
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
          <label>Image</label>

          <input type="file" onChange={imageChange} />
        </div>

        {preview && (
          <div className="preview">
            <img src={preview} alt="" />
          </div>
        )}

        <div className="form-group">
          <label>Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value === "true")}
          >
            <option value={true}>Active</option>

            <option value={false}>Inactive</option>
          </select>
        </div>

        <button type="submit">Save Category</button>
      </form>
    </div>
  );
}

export default Category;

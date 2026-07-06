import { useEffect, useState } from "react";
import axios from "axios";
import Select from "react-select";
import JoditEditor from "jodit-react";
import { useMemo, useRef } from "react";

export default function ProductForm() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState({});

  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    getCategories();
    getProducts();
  }, []);

  const getCategories = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/api/category");

      //  console.log(res.data);

      setCategories(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const getProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");

      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const validateBasicDetails = () => {
    let newErrors = {};

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (!formData.productName.trim()) {
      newErrors.productName = "Product Name is required";
    }

    if (!formData.basePrice) {
      newErrors.basePrice = "Base Price is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "productName") {
        updated.slug = value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9 ]/g, "")
          .replace(/\s+/g, "-");
      }

      return updated;
    });

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };
  const [formData, setFormData] = useState({
    category: "",
    productName: "",
    basePrice: "",
    colors: [],
    sizes: [],
    slug: "",
    shortDescription: "",
    sameAs: "",

    description: "",
    specifications: "",

    productGallery: [],
    mainImage: null,
    image2: null,
    image3: null,
    image4: null,
    image5: null,
    image6: null,

    metaTitle: "",
    metaDescription: "",
  });
  const handleSubmit = async () => {
    try {
      const form = new FormData();

      form.append("category", formData.category);
      form.append("productName", formData.productName);
      form.append("basePrice", formData.basePrice);

      form.append(
        "colors",
        JSON.stringify(formData.colors.map((item) => item.value)),
      );

      form.append(
        "sizes",
        JSON.stringify(formData.sizes.map((item) => item.value)),
      );

      form.append("slug", formData.slug);
      form.append("shortDescription", formData.shortDescription);
      form.append("sameAs", formData.sameAs);

      form.append("description", formData.description);
      form.append("specifications", formData.specifications);

      form.append("metaTitle", formData.metaTitle);
      form.append("metaDescription", formData.metaDescription);

      if (formData.mainImage) form.append("mainImage", formData.mainImage);

      if (formData.image2) form.append("image2", formData.image2);

      if (formData.image3) form.append("image3", formData.image3);

      if (formData.image4) form.append("image4", formData.image4);

      if (formData.image5) form.append("image5", formData.image5);

      if (formData.image6) form.append("image6", formData.image6);

      formData.productGallery.forEach((img) => {
        form.append("productGallery", img);
      });

      const res = await axios.post(
        "http://localhost:5000/api/products/create",
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (res.data.success) {
        alert("Product Created Successfully");
      }
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };
  const handleMultiSelect = (e) => {
    const { name, options } = e.target;

    const values = [];

    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        values.push(options[i].value);
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: values,
    }));
  };
  const removeImage = (name) => {
    setFormData((prev) => ({
      ...prev,
      [name]: null,
    }));
  };

  const removeGalleryImage = (index) => {
    const gallery = [...formData.productGallery];
    gallery.splice(index, 1);

    setFormData((prev) => ({
      ...prev,
      productGallery: gallery,
    }));
  };
  const handleSelect = (name, selected) => {
    setFormData((prev) => ({
      ...prev,
      [name]: selected,
    }));
  };
  const handleImageChange = (e) => {
    const { name, files } = e.target;

    if (name === "productGallery") {
      setFormData((prev) => ({
        ...prev,
        productGallery: Array.from(files),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    }
  };
  const colorOptions = [
    { value: "White", label: "White" },
    { value: "Black", label: "Black" },
    { value: "Grey", label: "Grey" },
    { value: "Green", label: "Green" },
    { value: "Blue", label: "Blue" },
    { value: "Brown", label: "Brown" },
  ];

  const sizeOptions = [
    { value: "600x600", label: "600 x 600" },
    { value: "600x1200", label: "600 x 1200" },
    { value: "800x1600", label: "800 x 1600" },
    { value: "1200x2400", label: "1200 x 2400" },
  ];

  const selectStyle = {
    control: (base) => ({
      ...base,

      minHeight: 48,

      borderRadius: 8,

      borderColor: "#ddd",

      boxShadow: "none",

      "&:hover": {
        borderColor: "#6a26e6",
      },
    }),

    menu: (base) => ({
      ...base,

      zIndex: 9999,
    }),
  };

  const editor = useRef(null);

  const config = useMemo(
    () => ({
      readonly: false,
      height: 400,
      placeholder: "Write here...",

      uploader: {
        insertImageAsBase64URI: true,
      },

      buttons: [
        "bold",
        "italic",
        "underline",
        "|",
        "ul",
        "ol",
        "|",
        "font",
        "fontsize",
        "|",
        "brush",
        "paragraph",
        "|",
        "image",
        "table",
        "link",
        "|",
        "align",
        "|",
        "undo",
        "redo",
        "|",
        "hr",
        "eraser",
        "fullsize",
      ],
    }),
    [],
  );
  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h2>Create Product</h2>
      </div>

      <div className="card-body">
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <span
              className={`nav-link ${activeTab === 0 ? "active" : ""}`}
              onClick={() => setActiveTab(0)}
            >
              Basic Details
            </span>
          </li>

          <li className="nav-item">
            <span
              className={`nav-link ${activeTab === 1 ? "active" : ""}`}
              onClick={() => {
                if (validateBasicDetails()) {
                  setActiveTab(1);
                }
              }}
            >
              Additional Details
            </span>
          </li>

          <li className="nav-item">
            <span
              className={`nav-link ${activeTab === 2 ? "active" : ""}`}
              onClick={() => {
                if (validateBasicDetails()) {
                  setActiveTab(2);
                }
              }}
            >
              Uploads
            </span>
          </li>

          <li className="nav-item">
            <span
              className={`nav-link ${activeTab === 3 ? "active" : ""}`}
              onClick={() => {
                if (validateBasicDetails()) {
                  setActiveTab(3);
                }
              }}
            >
              SEO Details
            </span>
          </li>
        </ul>

        {activeTab === 0 && (
          <div className="gv-form-grid">
            <div className="form-group-4">
              <div className="gv-form-group">
                <label>Category *</label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Select Category</option>

                  {categories.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.category_name}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <small className="gv-error">{errors.category}</small>
                )}
              </div>
              <div className="gv-form-group">
                <label>Product Name *</label>

                <input
                  type="text"
                  name="productName"
                  placeholder="Enter Product Name"
                  value={formData.productName}
                  onChange={handleChange}
                />
                {errors.productName && (
                  <small className="gv-error">{errors.productName}</small>
                )}
              </div>

              <div className="gv-form-group">
                <label>Base Price *</label>

                <input
                  type="number"
                  name="basePrice"
                  placeholder="Enter Base Price"
                  value={formData.basePrice}
                  onChange={handleChange}
                />
                {errors.basePrice && (
                  <small className="gv-error">{errors.basePrice}</small>
                )}
              </div>
            </div>
            <div className="form-group-4">
              <div className="gv-form-group">
                <label>Slug</label>

                <input
                  type="text"
                  name="slug"
                  placeholder="Product Slug"
                  value={formData.slug}
                  onChange={handleChange}
                />
                {errors.slug && (
                  <small className="gv-error">{errors.slug}</small>
                )}
              </div>
              <div className="gv-form-group">
                <label>Color</label>

                <Select
                  isMulti
                  options={colorOptions}
                  value={formData.colors}
                  onChange={(selected) => handleSelect("colors", selected)}
                  placeholder="Select Color"
                />
              </div>

              <div className="gv-form-group">
                <label>Size</label>

                <Select
                  isMulti
                  options={sizeOptions}
                  value={formData.sizes}
                  onChange={(selected) => handleSelect("sizes", selected)}
                  placeholder="Select Size"
                />
              </div>
            </div>
            <div className="gv-form-group gv-full">
              <label>Short Description</label>

              <textarea
                rows={4}
                name="shortDescription"
                placeholder="Write short description..."
                value={formData.shortDescription}
                onChange={handleChange}
              />
            </div>
            <div className="gv-form-group">
              <label>Same As Product</label>

              <select
                name="sameAs"
                value={formData.sameAs}
                onChange={handleChange}
              >
                <option value="">Select Product</option>

                {products.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.productName}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="gv-btn-primary"
              onClick={() => {
                if (validateBasicDetails()) {
                  setActiveTab(1);
                }
              }}
            >
              Next →
            </button>
          </div>
        )}

        {activeTab === 1 && (
          <div>
            <h5>Additional Details</h5>
            <div className="gv-form-group gv-full">
              <label>Description</label>

              <JoditEditor
                ref={editor}
                value={formData.description}
                config={config}
                onBlur={(newContent) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: newContent,
                  }))
                }
              />
            </div>
            <div className="gv-form-group gv-full">
              <label>Specifications</label>

              <JoditEditor
                ref={editor}
                value={formData.specifications}
                config={config}
                onBlur={(newContent) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: newContent,
                  }))
                }
              />
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <div>
            <h5>Uploads</h5>
            <div className="gv-upload-wrapper">
              <div className="gv-form-group gv-full">
                <label>Product Gallery</label>

                <input
                  type="file"
                  multiple
                  name="productGallery"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {formData.productGallery.length > 0 && (
                  <div className="gv-gallery-preview">
                    {formData.productGallery.map((img, index) => (
                      <div className="gv-gallery-item" key={index}>
                        <img src={URL.createObjectURL(img)} alt="" />

                        <button
                          type="button"
                          onClick={() => removeGalleryImage(index)}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="gv-image-grid">
                <div className="gv-form-group">
                  <label>Main Image *</label>

                  <input
                    type="file"
                    name="mainImage"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.mainImage && (
                    <div className="gv-image-preview">
                      <img
                        src={URL.createObjectURL(formData.mainImage)}
                        alt=""
                      />

                      <button
                        type="button"
                        onClick={() => removeImage("mainImage")}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div className="gv-form-group">
                  <label>Product Image 2</label>

                  <input
                    type="file"
                    name="image2"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.image2 && (
                    <div className="gv-image-preview">
                      <img src={URL.createObjectURL(formData.image2)} alt="" />

                      <button
                        type="button"
                        onClick={() => removeImage("image2")}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div className="gv-form-group">
                  <label>Product Image 3</label>

                  <input
                    type="file"
                    name="image3"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.image3 && (
                    <div className="gv-image-preview">
                      <img src={URL.createObjectURL(formData.image3)} alt="" />

                      <button
                        type="button"
                        onClick={() => removeImage("image3")}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div className="gv-form-group">
                  <label>Product Image 4</label>

                  <input
                    type="file"
                    name="image4"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.image4 && (
                    <div className="gv-image-preview">
                      <img src={URL.createObjectURL(formData.image4)} alt="" />

                      <button
                        type="button"
                        onClick={() => removeImage("image4")}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div className="gv-form-group">
                  <label>Product Image 5</label>

                  <input
                    type="file"
                    name="image5"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.image5 && (
                    <div className="gv-image-preview">
                      <img src={URL.createObjectURL(formData.image5)} alt="" />

                      <button
                        type="button"
                        onClick={() => removeImage("image5")}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div className="gv-form-group">
                  <label>Product Image 6</label>

                  <input
                    type="file"
                    name="image6"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.image6 && (
                    <div className="gv-image-preview">
                      <img src={URL.createObjectURL(formData.image6)} alt="" />

                      <button
                        type="button"
                        onClick={() => removeImage("image6")}
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="gv-btn-group">
                <button
                  type="button"
                  className="gv-btn-secondary"
                  onClick={() => {
                    if (validateBasicDetails()) {
                      setActiveTab(1);
                    }
                  }}
                >
                  ← Previous
                </button>

                <button
                  type="button"
                  className="gv-btn-primary"
                  onClick={() => setActiveTab(3)}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div>
            <h5>SEO Details</h5>
            <div className="gv-form-grid">
              <div className="gv-form-group gv-full">
                <label>Meta Title</label>

                <input
                  type="text"
                  name="metaTitle"
                  placeholder="Enter Meta Title"
                  value={formData.metaTitle}
                  onChange={handleChange}
                />
              </div>

              <div className="gv-form-group gv-full">
                <label>Meta Description</label>

                <textarea
                  rows="5"
                  name="metaDescription"
                  placeholder="Enter Meta Description"
                  value={formData.metaDescription}
                  onChange={handleChange}
                />
              </div>

              <div className="gv-btn-group">
                <button
                  type="button"
                  className="gv-btn-secondary"
                  onClick={() => setActiveTab(2)}
                >
                  ← Previous
                </button>

                <button
                  type="button"
                  className="gv-btn-primary"
                  onClick={handleSubmit}
                >
                  Save Product
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Fancybox } from "@fancyapps/ui";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

function ProductDetails() {
  const { fetchCartCount } = useCart();
  const { slug } = useParams();
  const navigate = useNavigate();
  const tabSectionRef = useRef(null);

  const [product, setProduct] = useState(null);

  const [images, setImages] = useState([]);

  const [activeImage, setActiveImage] = useState("");

  const [quantity, setQuantity] = useState(1);

  const [activeTab, setActiveTab] = useState("description");

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/getwebsingleProduct/${slug}`,
      );

      const data = res.data.product;

      setProduct(data);

      const gallery = [
        data.mainImage,
        data.image2,
        data.image3,
        data.image4,
        data.image5,
        data.image6,
        ...(data.productGallery || []),
      ].filter(Boolean);

      setImages(gallery);

      setActiveImage(gallery[0]);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    Fancybox.bind("[data-fancybox='gallery']", {
      animated: true,
      dragToClose: true,
      Toolbar: {
        display: {
          left: [],
          middle: [],
          right: ["close"],
        },
      },
    });

    return () => {
      Fancybox.destroy();
    };
  }, [images]);

  const handleMoreInformation = () => {
    setActiveTab("specification");

    setTimeout(() => {
      const offset = 120;

      const elementPosition =
        tabSectionRef.current.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }, 100);
  };
  const handleAddToCart = async () => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      navigate("/login", {
        state: {
          redirect: `/product/${slug}`,
        },
      });
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/cart/add",
        {
          productId: product._id,
          quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      await fetchCartCount();

      // Success Message
      toast.success(res.data.message || "Product added to cart");
      navigate("/cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add to cart");
    }
  };
  return (
    <>
      {/* Banner */}

      <section className="details-banner">
        <div className="container">
          <h1>{product?.productName}</h1>

          <div className="breadcrumb">Home / Products / Details</div>
        </div>
      </section>

      {/* Product Details */}

      <section className="product-details">
        <div className="pro-container">
          <div className="details-wrapper">
            {/* Gallery */}

            <div className="details-gallery">
              <div className="main-image">
                <img
                  src={`http://localhost:5000/uploads/products/${activeImage}`}
                  alt={product?.productName}
                />
              </div>

              <div className="thumb-images">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={`http://localhost:5000/uploads/products/${img}`}
                    alt={product?.productName}
                    className={activeImage === img ? "active-thumb" : ""}
                    onClick={() => setActiveImage(img)}
                  />
                ))}
              </div>
            </div>

            {/* Content */}

            <div className="details-content">
              <span className="product-category">
                {product?.category?.category_name}
              </span>

              <h2>{product?.productName}</h2>

              <div className="rating">
                ★★★★★
                <span>(146 Reviews)</span>
              </div>

              <div className="details-price">
                <span className="new-price">
                  ₹{product?.offerPrice ?? product?.basePrice}
                </span>

                {product?.discount > 0 && (
                  <>
                    <span className="old-price">₹{product?.basePrice}</span>

                    <span className="discount">{product?.discount}% OFF</span>
                  </>
                )}
              </div>

              <p className="short-desc">{product?.shortDescription}</p>

              {/* Quantity */}

              {/* Actions */}

              <div className="details-actions">
                <div className="quantity-box">
                  <button onClick={decreaseQty}>-</button>

                  <input type="text" value={quantity} readOnly />

                  <button onClick={increaseQty}>+</button>
                </div>
                <button
                  type="button"
                  className="cart-btn"
                  onClick={handleAddToCart}
                >
                  <i className="fa-solid fa-cart-shopping"></i>
                  Add To Cart
                </button>

                <button
                  className="wishlist-btn2"
                  onClick={() => addToWishlist(product._id)}
                >
                  <i className="fa-regular fa-heart"></i>
                </button>
              </div>

              <div className="trust-section">
                <div className="trust-item warranty">
                  <span>
                    <i className="fa-solid fa-medal"></i>
                  </span>

                  <span>5 Years Warranty</span>
                </div>

                <div className="trust-item waterproof">
                  <span>
                    <i className="fa-solid fa-droplet"></i>
                  </span>
                  <span>100% Waterproof</span>
                </div>

                <div className="trust-item termite">
                  <span>
                    <i className="fa-solid fa-bug-slash"></i>
                  </span>
                  <span>Termite Proof</span>
                </div>

                <div className="trust-item delivery">
                  <span>
                    <i className="fa-solid fa-truck-fast"></i>
                  </span>
                  <span>Pan India Delivery</span>
                </div>
              </div>

              {/* Extra Info */}
              <ul className="product-meta">
                <li>
                  <span>Category</span>

                  <span className="pro-met-span">
                    <small>:</small> {product?.category?.category_name}
                  </span>
                </li>

                <li>
                  <span>Colors</span>

                  <span className="pro-met-span">
                    <small>:</small>{" "}
                    {product?.colors?.length
                      ? product.colors.join(", ")
                      : "N/A"}
                  </span>
                </li>

                <li>
                  <span>Sizes</span>

                  <span className="pro-met-span">
                    <small>:</small>{" "}
                    {product?.sizes?.length ? product.sizes.join(", ") : "N/A"}
                  </span>
                </li>

                <li>
                  <span>Status</span>

                  <span className="pro-met-span">
                    <small>:</small>{" "}
                    {product?.status ? "Available" : "Out Of Stock"}
                  </span>
                </li>
              </ul>
              <div
                className="more-information"
                onClick={handleMoreInformation}
                style={{ cursor: "pointer" }}
              >
                <span>More Information</span>
                <i className="fa-solid fa-angle-down"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}

      <section className="product-tabs" ref={tabSectionRef}>
        <div className="container">
          <div className="tab-buttons">
            <button
              className={activeTab === "description" ? "active" : ""}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>

            <button
              className={activeTab === "specification" ? "active" : ""}
              onClick={() => setActiveTab("specification")}
            >
              Specifications
            </button>

            <button
              className={activeTab === "gallery" ? "active" : ""}
              onClick={() => setActiveTab("gallery")}
            >
              Gallery
            </button>

            <button
              className={activeTab === "reviews" ? "active" : ""}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "description" && (
              <>
                <h3>Product Description</h3>

                <div
                  dangerouslySetInnerHTML={{
                    __html: product?.description || "No description available.",
                  }}
                />
              </>
            )}

            {activeTab === "specification" && (
              <>
                <h3>Specifications</h3>

                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      product?.specifications || "No specifications available.",
                  }}
                />
              </>
            )}

            {activeTab === "gallery" && (
              <>
                <h3>Product Gallery</h3>

                <div className="product-gallery-grid">
                  {images.map((img, index) => (
                    <a
                      key={index}
                      href={`http://localhost:5000/uploads/products/${img}`}
                      data-fancybox="gallery"
                      className="gallery-item"
                    >
                      <img
                        src={`http://localhost:5000/uploads/products/${img}`}
                        alt={product?.productName}
                      />
                    </a>
                  ))}
                  {images.map((img, index) => (
                    <a
                      key={`second-${index}`}
                      href={`http://localhost:5000/uploads/products/${img}`}
                      data-fancybox="gallery"
                      className="gallery-item"
                    >
                      <img
                        src={`http://localhost:5000/uploads/products/${img}`}
                        alt={product?.productName}
                      />
                    </a>
                  ))}
                </div>
              </>
            )}

            {activeTab === "reviews" && (
              <>
                <h3>Customer Reviews</h3>

                <p>⭐⭐⭐⭐⭐ Excellent quality and finishing.</p>

                <p>⭐⭐⭐⭐⭐ Value for money product.</p>

                <p>⭐⭐⭐⭐⭐ Installation support was amazing.</p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;

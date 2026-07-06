import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function SpecialCollection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchSpecialCollection();
  }, []);

  const fetchSpecialCollection = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/category/placement/Special Collection",
      );

      setCategories(res.data.categories || []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="special-collection">
      <div className="container special-collect">
        <div className="collection-wrapper">
          {/* Left Promo */}
          <div className="promo-box">
            <span className="sub-title">Special Collection</span>

            <h2>Premium PVC Designs For Every Space</h2>

            <p>
              Discover modern PVC furniture, wall panels, ceilings and interior
              solutions designed for contemporary homes.
            </p>

            <div className="offer-text">UP TO 60% OFF</div>

            <div className="promo-img">
              <img src="/assets/img/collection/modular-kitchen.webp" alt="" />
            </div>

            <Link to="/products" className="explore-btn">
              Explore Collection
            </Link>
          </div>

          {/* Right Grid */}
          <div className="collection-grid">
            {categories.map((category) => (
              <Link
                to={`/products?category=${category._id}`}
                key={category._id}
              >
                <div className="collection-card" key={category._id}>
                  <img
                    src={
                      category.image
                        ? `http://localhost:5000/uploads/category/${category.image}`
                        : "/assets/img/no-image.png"
                    }
                    alt={category.category_name}
                  />

                  <h4>{category.category_name}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SpecialCollection;

import { useEffect, useState } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";

function ShowcaseSlider() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/category/placement/PVC Interior Solutions",
      );

      const data = (res.data.categories || res.data)
        .sort((a, b) => a._id.localeCompare(b._id)) // ID Ascending
        .slice(0, 10); // Only 10 Categories

      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="showcase-section">
      <div className="container">
        <div className="showcase-header">
          <h2>PVC Interior Solutions For Every Space</h2>

          <p>
            Discover our premium PVC furniture and interior solutions designed
            for modern homes and commercial spaces.
          </p>
        </div>

        <div className="showcase-slider-wrapper">
          <div className="showcase-prev">
            <i className="fa-solid fa-angle-left"></i>
          </div>

          <div className="showcase-next">
            <i className="fa-solid fa-angle-right"></i>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={5}
            spaceBetween={20}
            loop={categories.length > 5}
            navigation={{
              prevEl: ".showcase-prev",
              nextEl: ".showcase-next",
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              576: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              992: {
                slidesPerView: 4,
              },
              1200: {
                slidesPerView: 5,
              },
            }}
            className="showcaseSlider"
          >
            {categories.map((category) => (
              <SwiperSlide key={category._id}>
                <Link to={`/products?category=${category._id}`}>
                  <div className="showcase-card">
                    <img
                      src={
                        category.image
                          ? `http://localhost:5000/uploads/category/${category.image}`
                          : "/assets/img/no-image.png"
                      }
                      alt={category.category_name}
                    />

                    <h3>{category.category_name}</h3>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default ShowcaseSlider;

import { useEffect, useState, useRef } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";

function TopRatedSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products/latest");

      if (res.data.success) {
        const sortedProducts = [...res.data.products].sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );

        setProducts(sortedProducts);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const truncateText = (text, limit = 26) => {
    if (!text) return "";

    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  return (
    <section className="top-rated-section">
      <div className="container">
        <div className="section-top">
          <div>
            <h2>Top-Rated PVC Solutions</h2>
            <p>Crafted to complement modern Indian lifestyles</p>
          </div>

          <a href="#" className="view-all-btn">
            View All
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="top-rated-wrapper">
          <div className="top-rated-prev" ref={prevRef}>
            <i className="fa-solid fa-angle-left"></i>
          </div>

          <div className="top-rated-next" ref={nextRef}>
            <i className="fa-solid fa-angle-right"></i>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={4}
            spaceBetween={20}
            loop={products.length > 4}
            observer={true}
            observeParents={true}
            observeSlideChildren={true}
            speed={1200}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            onSwiper={(swiper) => {
              setTimeout(() => {
                if (!swiper.destroyed) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;

                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
              });
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              576: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 4,
              },
            }}
            className="topRatedSlider"
          >
            {products.map((item) => (
              <SwiperSlide key={item._id}>
                <Link to={`/product/${item.slug}`}>
                  <div className="rated-card">
                    <div className="rated-img">
                      <img
                        src={`http://localhost:5000/uploads/products/${item.mainImage}`}
                        alt={item.productName}
                      />
                    </div>

                    <div className="rated-content">
                      <h3>{truncateText(item.productName, 26)}</h3>

                      <div className="rating">
                        ★★★★★ <span>(5.0)</span>
                      </div>

                      <div className="price-area">
                        <span className="price">
                          ₹
                          {(item.offerPrice || item.basePrice).toLocaleString(
                            "en-IN",
                          )}
                        </span>

                        {item.discount > 0 && (
                          <>
                            <span className="old-price">
                              ₹{item.basePrice.toLocaleString("en-IN")}
                            </span>

                            <span className="discount">
                              {item.discount}% OFF
                            </span>
                          </>
                        )}
                      </div>
                    </div>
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

export default TopRatedSlider;

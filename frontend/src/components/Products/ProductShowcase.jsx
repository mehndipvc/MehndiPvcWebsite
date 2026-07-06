import { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { useRef } from "react";
import { Link } from "react-router-dom";

import "swiper/css";

function ProductShowcase() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products/latest");

    if (res.data.success) {
      setProducts(res.data.products);
    }
  };
  return (
    <section className="product-showcase">
      <div className="container pro-contain">
        <div className="product-header">
          <div>
            <h2>Discover What's New</h2>
            <p>Designed to transform your everyday living.</p>
          </div>

          <a href="#" className="view-all-btn">
            View All
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="product-slider-wrapper">
          <div className="product-prev" ref={prevRef}>
            <i className="fa-solid fa-angle-left"></i>
          </div>

          <div className="product-next" ref={nextRef}>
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
            className="productSlider"
          >
            {products.map((item) => (
              <SwiperSlide key={item._id}>
                <Link to={`/product/${item.slug}`}>
                  <div className="product-card">
                    <div className="product-image">
                      <img
                        src={`http://localhost:5000/uploads/products/${item.mainImage}`}
                        alt={item.productName}
                      />
                    </div>

                    <div className="product-content">
                      <h3>
                        {item.productName.length > 26
                          ? item.productName.substring(0, 26) + "..."
                          : item.productName}
                      </h3>

                      <div className="price-box">
                        <span className="price">
                          ₹
                          {item.offerPrice
                            ? item.offerPrice.toLocaleString("en-IN")
                            : item.basePrice.toLocaleString("en-IN")}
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

export default ProductShowcase;

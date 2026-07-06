import { useEffect, useState } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";

function AdsBannerSlider() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers");

      if (res.data.success) {
        const activeOffers = res.data.offers.filter(
          (item) => item.status && item.banner
        );

        setOffers(activeOffers);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="ads-banner-section">
      <div className="ads-banner-container">
        <div className="ads-banner-wrapper">
          <div className="ads-prev">
            <i className="fa-solid fa-angle-left"></i>
          </div>

          <div className="ads-next">
            <i className="fa-solid fa-angle-right"></i>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={3}
            spaceBetween={20}
            loop={offers.length > 3}
            speed={1000}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".ads-prev",
              nextEl: ".ads-next",
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = ".ads-prev";
              swiper.params.navigation.nextEl = ".ads-next";
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              576: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
            className="ads-banner-carousel"
          >
            {offers.map((offer) => (
              <SwiperSlide key={offer._id}>
                <a href="#" className="banner-item">
                  <img
                    src={`http://localhost:5000/uploads/offers/${offer.banner}`}
                    alt={offer.title}
                  />
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default AdsBannerSlider;
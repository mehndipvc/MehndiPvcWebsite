import { useEffect, useState } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";

function HeroSlider() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers/hero");

      if (res.data.success) {
        setOffers(res.data.offers);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="hero-section">
      <div className="container-fluid">
        <div className="hero-wrapper">
          {/* Left Slider */}

          <div className="hero-left">
            <div className="hero-prev">
              <i className="fa-solid fa-angle-left"></i>
            </div>

            <div className="hero-next">
              <i className="fa-solid fa-angle-right"></i>
            </div>

            <Swiper
              modules={[Autoplay, Navigation]}
              slidesPerView={1}
              loop={true}
              navigation={{
                prevEl: ".hero-prev",
                nextEl: ".hero-next",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              className="heroSlider"
            >
              <SwiperSlide>
                <div className="slide-item">
                  <img
                    src="/assets/img/banner/MEHNDI-PVC-BED-1-102-822x570.webp"
                    alt="PVC Bed"
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="slide-item">
                  <img
                    src="/assets/img/banner/modular-kitchen2.webp"
                    alt="Modular Kitchen"
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="slide-item">
                  <img
                    src="/assets/img/banner/pvcpanel-ceiling.webp"
                    alt="PVC Ceiling"
                  />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="slide-item">
                  <img
                    src="/assets/img/banner/MEHNDI-PVC-BED-1-102-822x570.webp"
                    alt="PVC Bed"
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="slide-item">
                  <img
                    src="/assets/img/banner/modular-kitchen2.webp"
                    alt="Modular Kitchen"
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="slide-item">
                  <img
                    src="/assets/img/banner/pvcpanel-ceiling.webp"
                    alt="PVC Ceiling"
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

          {/* Right Banner */}

          <div className="hero-right">
            {offers.length > 0 ? (
              offers.map((offer) => (
                <div className="side-banner" key={offer._id}>
                  <img
                    src={`http://localhost:5000/uploads/offers/${offer.banner}`}
                    alt={offer.title}
                  />
                </div>
              ))
            ) : (
              <>
                <div className="side-banner">
                  <img
                    src="/assets/img/offer-banner/home_hero_3.png"
                    alt="Offer"
                  />
                </div>

                <div className="side-banner">
                  <img
                    src="/assets/img/offer-banner/home_hero_2.png"
                    alt="Offer"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;

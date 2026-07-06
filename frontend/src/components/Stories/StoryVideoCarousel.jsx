import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";

function StoryVideoCarousel() {
  return (
    <section className="story-style-sec">
      <div className="story-style-container">
        <div className="product-header">
          <div>
            <h2>Stories Behind the Style</h2>
            <p>Designed to transform your everyday living.</p>
          </div>

          <a href="#" className="view-all-btn">
            View All
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="story-slider-wrapper">
          <div className="story-prev">
            <i className="fa-solid fa-angle-left"></i>
          </div>

          <div className="story-next">
            <i className="fa-solid fa-angle-right"></i>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={4}
            spaceBetween={20}
            loop={true}
            loopAdditionalSlides={5}
            speed={800}
            watchSlidesProgress={true}
            navigation={{
              prevEl: ".story-prev",
              nextEl: ".story-next",
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = ".story-prev";
              swiper.params.navigation.nextEl = ".story-next";
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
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
                slidesPerView: 4,
              },
            }}
            className="storyVideoCarousel"
          >
            <SwiperSlide>
              <div className="video-item">
                <div className="video-card">
                  <video autoPlay muted loop playsInline>
                    <source src="/assets/videos/1.mp4" type="video/mp4" />
                  </video>
                </div>

                <div className="video-content">
                  <h5>Premium Wooden Sofa Collection</h5>

                  <div className="rating">
                    ★★★★★ <span>(198)</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="video-item">
                <div className="video-card">
                  <video autoPlay muted loop playsInline>
                    <source src="/assets/videos/2.mp4" type="video/mp4" />
                  </video>
                </div>

                <div className="video-content">
                  <h5>Luxury Bedroom Furniture Set</h5>

                  <div className="rating">
                    ★★★★★ <span>(228)</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="video-item">
                <div className="video-card">
                  <video autoPlay muted loop playsInline>
                    <source src="/assets/videos/3.mp4" type="video/mp4" />
                  </video>
                </div>

                <div className="video-content">
                  <h5>Modern Dining Table Collection</h5>

                  <div className="rating">
                    ★★★★★ <span>(80)</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="video-item">
                <div className="video-card">
                  <video autoPlay muted loop playsInline>
                    <source src="/assets/videos/4.mp4" type="video/mp4" />
                  </video>
                </div>

                <div className="video-content">
                  <h5>Outdoor Swing Chair Collection</h5>

                  <div className="rating">
                    ★★★★★ <span>(204)</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="video-item">
                <div className="video-card">
                  <video autoPlay muted loop playsInline>
                    <source src="/assets/videos/5.mp4" type="video/mp4" />
                  </video>
                </div>

                <div className="video-content">
                  <h5>Designer Fabric Sofa Collection</h5>

                  <div className="rating">
                    ★★★★★ <span>(90)</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default StoryVideoCarousel;

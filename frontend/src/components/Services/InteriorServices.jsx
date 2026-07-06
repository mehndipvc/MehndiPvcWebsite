function InteriorServices() {
  return (
    <section className="interior-services">
      <div className="container interior-container">
        <div className="int-section-heading">
          <span className="int-sub-title">
            MANIFEST YOUR IMAGINATION
          </span>

          <h2>Transform Your Space With PVC Interiors</h2>
        </div>

        <div className="int-service-grid">
          {/* Card 1 */}
          <div className="int-service-card">
            <div className="int-service-image">
              <img
                src="/assets/img/service/minimalist.png"
                alt=""
              />
            </div>

            <div className="int-service-icon">
              <i className="fa-solid fa-house"></i>
            </div>

            <div className="int-service-content">
              <h3>Decoration</h3>

              <p>
                Want to decorate your dream home like a dream?
                Contact us to prepare your dream home with
                modern methods and high-quality designs.
              </p>

              <ul>
                <li>Personalized Home Decor</li>
                <li>Modern & Aesthetic Designs</li>
                <li>Premium Quality Materials</li>
              </ul>

              <a href="#">
                Explore
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="int-service-card">
            <div className="int-service-image">
              <img
                src="/assets/img/service/Modern.png"
                alt=""
              />
            </div>

            <div className="int-service-icon">
              <i className="fa-solid fa-building"></i>
            </div>

            <div className="int-service-content">
              <h3>Commercial</h3>

              <p>
                Got a new office or planning a renovation?
                We are ready to make your office modern,
                functional and professional.
              </p>

              <ul>
                <li>Office Interiors & Renovation</li>
                <li>Space Planning & Design</li>
                <li>Modern, Functional & Professional</li>
              </ul>

              <a href="#">
                Explore
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="int-service-card">
            <div className="int-service-image">
              <img
                src="/assets/img/service/living.png"
                alt=""
              />
            </div>

            <div className="int-service-icon">
              <i className="fa-solid fa-couch"></i>
            </div>

            <div className="int-service-content">
              <h3>Interior Studio</h3>

              <p>
                Modern solutions for private offices,
                conference rooms, collaborative spaces,
                kitchens, bedrooms and more.
              </p>

              <ul>
                <li>Private Offices & Meeting Rooms</li>
                <li>Kitchens, Bedrooms & More</li>
                <li>Collaborative & Creative Spaces</li>
              </ul>

              <a href="#">
                Explore
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteriorServices;
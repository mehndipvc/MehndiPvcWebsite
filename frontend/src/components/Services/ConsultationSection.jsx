function ConsultationSection() {
  return (
    <section className="consultation-section">
      <div className="container">
        <div className="consultation-wrapper">
          <div className="consultation-content">
            <span>FREE CONSULTATION</span>

            <h2>
              Need Some Interior-Related Guidance?
            </h2>

            <p>
              Request a free consultation and get a
              customized price estimate for your dream PVC
              interior project.
            </p>

            <div className="consultation-buttons">
              <a href="#" className="btn-primary">
                Get Free Quote
              </a>

              <a
                href="tel:+918695114441"
                className="btn-secondary"
              >
                Call Now
              </a>
            </div>
          </div>

          <div className="consultation-image">
            <img
              src="/assets/img/collection/PVC FURNITURE.webp"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConsultationSection;
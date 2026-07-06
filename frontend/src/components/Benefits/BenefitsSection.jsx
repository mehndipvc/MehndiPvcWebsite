function BenefitsSection() {
  return (
    <section className="benefits-section">
      <div className="container">
        <div className="section-heading">
          <span>WHY CHOOSE UPVC</span>

          <h2>Benefits of UPVC Furniture</h2>

          <p>
            Modern, durable and maintenance-free furniture
            solutions designed for today's lifestyle.
          </p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="icon">
              <i className="fa-solid fa-droplet"></i>
            </div>

            <h3>100% Waterproof</h3>

            <p>
              Doesn't get damaged by moisture, water or
              humidity.
            </p>
          </div>

          <div className="benefit-card">
            <div className="icon">
              <i className="fa-solid fa-bug-slash"></i>
            </div>

            <h3>Termite Proof</h3>

            <p>
              Complete protection from termites, insects and
              decay.
            </p>
          </div>

          <div className="benefit-card">
            <div className="icon">
              <i className="fa-solid fa-shield-halved"></i>
            </div>

            <h3>Rust Free</h3>

            <p>
              Corrosion resistant and suitable for long-term
              use.
            </p>
          </div>

          <div className="benefit-card">
            <div className="icon">
              <i className="fa-solid fa-feather"></i>
            </div>

            <h3>Lightweight</h3>

            <p>
              Easy to move and install without compromising
              strength.
            </p>
          </div>

          <div className="benefit-card">
            <div className="icon">
              <i className="fa-solid fa-leaf"></i>
            </div>

            <h3>Eco Friendly</h3>

            <p>
              Reduces wood usage and helps protect natural
              resources.
            </p>
          </div>

          <div className="benefit-card">
            <div className="icon">
              <i className="fa-solid fa-screwdriver-wrench"></i>
            </div>

            <h3>Easy Maintenance</h3>

            <p>
              No polishing, painting or expensive upkeep
              required.
            </p>
          </div>
        </div>

        {/* Stats Row */}
      </div>
    </section>
  );
}

export default BenefitsSection;
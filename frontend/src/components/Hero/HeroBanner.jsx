function HeroBanner() {
  return (
    <section className="premium-sale-banner">
      {/* Left Side */}
      <div className="sale-left">
        <span className="sale-tag">
          <i className="fa-solid fa-tag"></i>
          SUMMER SALE
        </span>

        <h2>
          UP TO <span>70%</span> OFF
        </h2>
      </div>

      {/* Middle Side */}
      <div className="sale-middle">
        <div className="sale-end">
          <i className="fa-regular fa-clock"></i>
          <span>SALE ENDS IN</span>
        </div>

        <div className="timer">
          <div className="time-box">
            <strong id="days">198</strong>
            <small>DAYS</small>
          </div>

          <div className="time-box">
            <strong id="hours">02</strong>
            <small>HRS</small>
          </div>

          <div className="time-box">
            <strong id="minutes">23</strong>
            <small>MINS</small>
          </div>

          <div className="time-box">
            <strong id="seconds">24</strong>
            <small>SECS</small>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="sale-right">
        <a href="#" className="sale-btn">
          Shop Now
          <i className="fa-solid fa-arrow-right"></i>
        </a>

        <div className="shipping-info">
          <i className="fa-solid fa-truck-fast"></i>

          <div className="free-ship-tag">
            <strong>FREE SHIPPING</strong>
            <span>on orders over 5 lakh</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
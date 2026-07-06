function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-left">
          <a href="#">
            <i className="fa-solid fa-truck"></i> Pan India Delivery
          </a>

          <a href="#">
            <i className="fa-solid fa-shield-halved"></i> Quality Assured
          </a>

          <a href="#">
            <i className="fa-solid fa-award"></i> 10+ Years of Trust
          </a>
        </div>

        <div className="top-right">
          <a href="#">
            <i className="fa-solid fa-phone"></i> +91-9314444747
          </a>

          <a href="#">
            <i className="fa-solid fa-store"></i> Become a Franchise
          </a>

          <a href="#">
            <i className="fa-solid fa-location-dot"></i> Track Order
          </a>

          <a href="#">
            <i className="fa-regular fa-circle-question"></i> Help Center
          </a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
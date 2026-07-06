function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Company */}
          <div className="footer-col">
            <h3>MEHNDI PVC PROFILE</h3>

            <p>
              We provide all kinds of PVC interior designing
              works in Kolkata and all over India with premium
              quality furniture and interior solutions.
            </p>

            <div className="social-links">
              <a href="#">
                <i className="fab fa-facebook-f"></i>
              </a>

              <a href="#">
                <i className="fab fa-instagram"></i>
              </a>

              <a href="#">
                <i className="fab fa-youtube"></i>
              </a>

              <a href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>

            <ul>
              <li>
                <a href="#">Home</a>
              </li>

              <li>
                <a href="#">About Us</a>
              </li>

              <li>
                <a href="#">Our Services</a>
              </li>

              <li>
                <a href="#">Gallery</a>
              </li>

              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Our Services</h4>

            <ul>
              <li>
                <a href="#">PVC Bedroom Design</a>
              </li>

              <li>
                <a href="#">Modular Kitchen</a>
              </li>

              <li>
                <a href="#">PVC Dining Table</a>
              </li>

              <li>
                <a href="#">PVC TV Unit</a>
              </li>

              <li>
                <a href="#">PVC Wall Panel</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Get In Touch</h4>

            <ul className="contact-info">
              <li>
                <i className="fa-solid fa-location-dot"></i>
                Dakshin Jagaddal, Rajpur, Kolkata - 700151
              </li>

              <li>
                <i className="fa-solid fa-phone"></i>
                +91 8695114441
              </li>

              <li>
                <i className="fa-solid fa-envelope"></i>
                info@mehndipvc.com
              </li>
            </ul>
          </div>
        </div>

        {/* Middle */}

        <div className="footer-middle">
          <div className="cities">
            <strong>
              Service Available Across India :
            </strong>

            Kolkata, Delhi, Mumbai, Bangalore,
            Hyderabad, Chennai, Pune, Ahmedabad,
            Jaipur, Lucknow, Bhubaneswar and more.
          </div>
        </div>

        {/* Bottom */}

        <div className="footer-bottom">
          <div className="copyright">
            © 2026 Mehndi PVC Profile. All Rights Reserved.
          </div>

          <div className="footer-links">
            <a href="#">Privacy Policy</a>

            <a href="#">Terms & Conditions</a>

            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
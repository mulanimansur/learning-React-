const Footer = () => {
  return (
    <footer className="footer-section ">
      <div className="container py-5">
        <div className="row g-4">

          {/* About */}
          <div className="col-md-4">
            <h2 className="footer-logo">👑 ROYAL TASTE</h2>
            <p>
              Experience delicious flavours, fresh ingredients
              and unforgettable dining moments.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4">
            <h4>Contact Us</h4>
            <p>📍 Pimpri, Maharashtra</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ royaltaste@gmail.com</p>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Royal Taste. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
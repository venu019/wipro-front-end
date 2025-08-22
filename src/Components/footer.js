import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row gy-4">
          {/* Brand and About */}
          <div className="col-md-4">
            <h4 className="fw-bold text-warning mb-3">🍴 Foodie Haven</h4>
            <p className="small">
              Experience authentic flavors crafted with passion. At Foodie Haven,
              every bite is a journey into taste and tradition.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-light fs-5">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 col-sm-6">
            <h5 className="fw-bold text-warning">Quick Links</h5>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/menu" className="text-light text-decoration-none">Menu</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
              <li><a href="/offers" className="text-light text-decoration-none">Offers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3 col-sm-6">
            <h5 className="fw-bold text-warning">Contact Us</h5>
            <p className="small mb-1"><i className="bi bi-geo-alt-fill text-warning me-2"></i>123 Food Street, Hyderabad</p>
            <p className="small mb-1"><i className="bi bi-telephone-fill text-warning me-2"></i>+91 98765 43210</p>
            <p className="small"><i className="bi bi-envelope-fill text-warning me-2"></i>info@foodiehaven.com</p>
          </div>

          {/* Newsletter */}
          <div className="col-md-3">
            <h5 className="fw-bold text-warning">Stay Updated</h5>
            <p className="small">Subscribe to get special offers & the latest news.</p>
            <form>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  style={{ borderRadius: "25px 0 0 25px" }}
                />
                <button
                  className="btn btn-warning text-dark fw-bold"
                  type="submit"
                  style={{ borderRadius: "0 25px 25px 0" }}
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-light my-4" />

        {/* Bottom Section */}
        <div className="row text-center">
          <div className="col-12 small">
            &copy; {new Date().getFullYear()} <span className="text-warning">Foodie Haven</span>. 
            All Rights Reserved. | Made with ❤️ for food lovers.
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        footer a:hover {
          color: #ff6b00 !important;
        }
      `}</style>
    </footer>
  );
};

export default Footer;

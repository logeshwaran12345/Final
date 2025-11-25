import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-dark text-white pt-5 pb-3">
        <div className="container">
          <div className="row gy-4">

            {/* Company Info */}
            <div className="col-lg-3 col-md-6">
              <h4 className="fw-bold text-uppercase">LOGU PET SHOP</h4>
              <p className="small mt-3">
                9A, Tamilnadu Grama Bank 1st Floor<br />
                Kulithalai - 639104
              </p>

              <p className="small mb-1">
                <strong>Phone:</strong> +91 9042523227
              </p>
              <p className="small">
                <strong>Email:</strong> logupetshop@gmail.com
              </p>
            </div>

            {/* Useful Links */}
            <div className="col-lg-3 col-md-6">
              <h5 className="mb-3 fw-semibold">Useful Links</h5>
              <ul className="list-unstyled small">
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Home
                </li>
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> About Us
                </li>
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Shop
                </li>
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Contact
                </li>
              </ul>
            </div>

            {/* Pet Services */}
            <div className="col-lg-3 col-md-6">
              <h5 className="mb-3 fw-semibold">Our Services</h5>
              <ul className="list-unstyled small">
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Pet Foods
                </li>
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Pet Grooming
                </li>
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Pet Accessories
                </li>
                <li className="mb-2">
                  <i className="bi bi-chevron-right me-1"></i> Pet Adoption Support
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="col-lg-3 col-md-6">
              <h5 className="mb-3 fw-semibold">Follow Us</h5>
              <p className="small">
                Follow us for the latest pet products & offers.
              </p>

              <div className="d-flex gap-3 mt-2">
                <div className="social-icon rounded-circle border p-2">
                  <i className="bi bi-twitter-x"></i>
                </div>
                <div className="social-icon rounded-circle border p-2">
                  <i className="bi bi-facebook"></i>
                </div>
                <div className="social-icon rounded-circle border p-2">
                  <i className="bi bi-instagram"></i>
                </div>
                <div className="social-icon rounded-circle border p-2">
                  <i className="bi bi-youtube"></i>
                </div>
              </div>
            </div>

          </div>

          {/* Divider */}
          <hr className="border-secondary my-4" />

          {/* Bottom Row */}
          <div className="row align-items-center text-center">
            <div className="col-lg-6 small mb-2">
              © 2025 LOGU PET SHOP. All rights reserved.
            </div>

            <div className="col-lg-6">
              <img
                src="/src/assets/images/FooterImages/payment_icon1.svg"
                alt="Payment Icons"
                className="img-fluid"
                style={{ maxHeight: "45px" }}
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

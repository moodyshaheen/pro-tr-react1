import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row text-start">

          {/* Get In Touch */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Get In Touch</h5>
            <p>
              No dolore ipsum accusam no lorem. Invidunt sed clita kasd clita et
              et dolor sed dolor. Rebum tempor no vero est magna amet no.
            </p>
          </div>

          {/* Quick Shop */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Quick Shop</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Home</a></li>
              <li><a href="#" className="text-white text-decoration-none">About</a></li>
              <li><a href="#" className="text-white text-decoration-none">Shop</a></li>
              <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-white text-decoration-none">Cart</a></li>
            </ul>
          </div>

          {/* Shop Media */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Shop Media</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-5"><FaFacebookF /></a>
              <a href="#" className="text-white fs-5"><FaTwitter /></a>
              <a href="#" className="text-white fs-5"><FaInstagram /></a>
              <a href="#" className="text-white fs-5"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Newsletter</h5>
            <p>Duo stet tempor ipsum sit amet magna ipsum tempor est</p>
            <div className="input-group">
              <input
                type="email"
                className="form-control"
                placeholder="Your email address"
              />
              <button className="btn btn-warning">Button</button>
            </div>
          </div>
        </div>

        <hr className="border-light" />

        {/* Footer Bottom */}
        <div className="d-flex justify-content-between flex-column flex-md-row align-items-center">
          <p className="mb-0">
            © Copywrite By Bravo Team , All Right Reserved
          </p>
          <div className="mt-3 mt-md-0">
            <img
              src="https://i.ibb.co/tZ9z6Lv/payment.png"
              alt="payment methods"
              style={{ height: "30px" }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import React from 'react';
import { Link } from 'react-router-dom'; // لتفعيل زر التنقل

function About() {
  return (
    <div className="container my-5 py-5">
      <div className="row align-items-center">

        {/* الصورة */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="https://img.freepik.com/free-photo/shopping-cart-with-packages-laptop-online-shopping-campaign_23-2148318772.jpg"
            alt="Shopping"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* النص */}
        <div className="col-md-6">
          <h2 className="mb-4 fw-bold">
            About <span style={{ color: '#cddc39' }}>Us</span>
          </h2>

          <h4 className="mb-3">
            Welcome To <span style={{ color: '#cddc39' }}>Bravo Shop</span>
          </h4>

          <p className="text-muted">
            <span style={{ color: '#cddc39', fontWeight: 'bold' }}>Bravo Shop</span> is Best online Shopping Company. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quisquam expedita dolore omnis cumque ipsa vel nam non necessitatibus
            eius, molestiae officiis, rem et distinctio? Nisi voluptates amet in
            aliquam sapiente.
          </p>

          <Link to="/shop" className="btn border mt-3 px-4 py-2" style={{ color: '#cddc39', borderColor: '#cddc39' }}>
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;

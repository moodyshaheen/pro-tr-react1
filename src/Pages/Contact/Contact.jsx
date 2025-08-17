import React from 'react';

function Contact() {
  return (
    <div className="container my-5 py-5">
      <h2 className="text-center fw-bold mb-5">
        Contact <span style={{ color: '#cddc39' }}>Us</span>
      </h2>

      <div className="row">
        {/* Form section */}
        <div className="col-md-8">
          <div className="bg-light p-4 rounded shadow-sm">
            <form>
              <div className="mb-3">
                <input type="text" placeholder="Name" className="form-control" />
              </div>
              <div className="mb-3">
                <input type="email" placeholder="Email" className="form-control" />
              </div>
              <div className="mb-3">
                <input type="text" placeholder="Subject" className="form-control" />
              </div>
              <div className="mb-3">
                <textarea
                  rows="5"
                  placeholder="Message"
                  className="form-control"
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn"
                style={{ backgroundColor: '#cddc39', color: '#000' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact info & map */}
        <div className="col-md-4 mt-4 mt-md-0">
          {/* Google map */}
          <div className="mb-3">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.0127953679844!2d31.49792807485615!3d30.059611918058795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583d9de0fbb1f3%3A0xb43a1f9e83977ec7!2z2YXYrdin2YHYuNipINin2YTYp9mE2YjZhNmK2KfYqiAtIFphZ2F6aWc!5e0!3m2!1sen!2seg!4v1660069142732!5m2!1sen!2seg"
              width="100%"
              height="200"
              style={{ border: '0' }}
              allowFullScreen=""
              loading="lazy"
              title="map"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="bg-light p-3 rounded shadow-sm">
            <p className="mb-2">
              📍 <strong>Egypt - Sharkia - Zagazig</strong>
            </p>
            <p className="mb-2">
              📧 <strong>bravocoading123@gmail.com</strong>
            </p>
            <p>
              📞 <strong>+0123456789</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

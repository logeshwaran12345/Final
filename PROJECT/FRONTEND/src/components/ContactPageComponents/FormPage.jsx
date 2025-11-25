import React from "react";

const FormPage = () => {
  return (
    <>
      <div className="container my-5">
        <div className="row">

          {/* LEFT – FORM SECTION */}
          <div className="col-lg-6 col-md-12">
            <h2 className="fw-bold mb-4">Get In Touch</h2>

            <form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Your Name</label>
                  <input type="text" className="form-control" required />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Your Email</label>
                  <input type="email" className="form-control" required />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input type="text" className="form-control" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="6"
                  placeholder="Your message"
                ></textarea>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="btn px-4 py-2"
                style={{
                  background: "#ffa000",
                  color: "white",
                  borderRadius: "30px",
                }}
              >
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT – MAP SECTION */}
          <div className="col-lg-6 col-md-12 mt-5 mt-lg-0">
            <div className="shadow-sm rounded overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.6968789785233!2d144.94614237530226!3d-37.820568434426065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d5a3ff30273%3A0x40e5d9c9f7c28623!2sMarket%20Skope!5e0!3m2!1sen!2sin!4v1750326819452!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default FormPage;

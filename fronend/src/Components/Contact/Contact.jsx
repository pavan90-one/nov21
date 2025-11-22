import React from "react";

function Contact() {
  return (
    <div className="container py-5">

      {/* Header Section */}
      <div className="row align-items-center mb-5">
        <div className="col-lg-6">
          <h1 className="fw-bold text-primary">Contact Us</h1>
          <p className="text-muted fs-5">
            Get in touch with PR Super Market. We are always here to help you!
          </p>
        </div>
      </div>

      {/* PR Super Market Details */}
      <div className="p-4 mb-4 rounded shadow-sm bg-light border">
        <h4 className="fw-bold text-primary">About PR Super Market</h4>
        <p className="mt-3 text-secondary">
          PR Super Market is your trusted destination for fresh groceries, 
          organic produce, home essentials, and quality household products.  
          We strive to provide the best shopping experience with premium 
          quality products at affordable prices.  
          <br /><br />
          Our customer-first approach ensures clean stores, excellent service, 
          and a wide variety of products to meet all your daily needs.
        </p>
      </div>

      {/* Contact Form */}
      <div className="card shadow border-0">
        <div className="card-body p-4">
          <h4 className="mb-4 fw-bold">Send Us a Message</h4>

          <form>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label fw-semibold">Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Email ID</label>
                <input type="email" className="form-control" placeholder="example@gmail.com" />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Phone Number</label>
                <input type="text" className="form-control" placeholder="9876543210" />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Location</label>
                <input type="text" className="form-control" placeholder="City / Area" />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea className="form-control" rows="4" placeholder="Write your message"></textarea>
              </div>

            </div>

            <div className="mt-4">
              <button className="btn btn-primary px-4 py-2 fw-semibold">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  );
}

export default Contact;

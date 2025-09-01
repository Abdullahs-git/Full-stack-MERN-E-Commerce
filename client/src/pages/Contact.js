import React from "react";
import Layout from "./../components/Layout/Layout";
import { BiMailSend, BiPhoneCall } from "react-icons/bi";

const Contact = () => {
  return (
    <Layout title={"Contact Us - Panda Tech"}>
      {/* Banner Image */}
      <div className="banner-container">
        <img
          src="/images/contact-banner.jpg" 
          alt="Contact Us Banner"
          className="banner-img"
        />
      </div>

      {/* Contact Us Section */}
      <div className="container contact-container">
        <h2 className="contact-heading">Get in Touch</h2>
        <div className="row contactus">
          <div className="col-md-6">
            <img
              src="/images/contactus.jpg"
              alt="Contact Us"
              className="contact-img"
            />
          </div>
          <div className="col-md-6 contact-text">
            <h3 className="contact-title">Contact Information</h3>
            <p className="contact-description">
              Have a question or need more information about our products? Feel free to reach out to us anytime. We are available 24/7 to assist you.
            </p>
            <p className="contact-detail">
              <BiMailSend className="contact-icon" /> <strong>Email:</strong> help@pandatech.com
            </p>
            <p className="contact-detail">
              <BiPhoneCall className="contact-icon" /> <strong>Phone:</strong> 0312-7797897
            </p>
          </div>
        </div>
      </div>

      {/* CSS Styling */}
      <style>
        {`
          .banner-container {
            width: 100%;
            text-align: center;
            margin-bottom: 30px;
          }
          .banner-img {
            width: 100%;
            max-height: 300px;
            object-fit: cover;
          }
          .contact-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
          }
          .contact-heading {
            text-align: center;
            font-size: 2rem;
            font-weight: bold;
            margin-bottom: 20px;
            color: #333;
          }
          .contact-img {
            width: 100%;
            border-radius: 10px;
          }
          .contact-text {
            text-align: justify;
            font-size: 1.1rem;
            line-height: 1.6;
            color: #555;
          }
          .contact-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: #222;
            margin-bottom: 10px;
          }
          .contact-description {
            margin-bottom: 20px;
          }
          .contact-detail {
            font-size: 1.1rem;
            margin-top: 10px;
          }
          .contact-icon {
            color: #007bff;
            margin-right: 8px;
            font-size: 1.3rem;
          }
        `}
      </style>
    </Layout>
  );
};

export default Contact;

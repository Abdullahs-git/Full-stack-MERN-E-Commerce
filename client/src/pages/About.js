import React from "react";
import Layout from "./../components/Layout/Layout";

const About = () => {
  return (
    <Layout title={"About Us - Ecommerce App"}>
      {/* Banner Image */}
      <div className="banner-container">
        <img
          src="/images/about-banner.jpg" 
          alt="About Us Banner"
          className="banner-img"
        />
      </div>

      {/* About Us Content */}
      <div className="container about-container">
        <h2 className="about-heading">Who We Are</h2>
        <div className="row contactus">
          <div className="col-md-6">
            <img
              src="/images/about.png"
              alt="About Us"
              className="about-img"
            />
          </div>
          <div className="col-md-6 about-text">
            <p>
              <strong>Welcome to Panda Tech!</strong> We are dedicated to revolutionizing your tech experience with cutting-edge innovation and premium quality. Specializing in audio gadgets, smart accessories, and lifestyle tech, we combine modern design with advanced technology to enhance your everyday life.
            </p>
            <p>
              At Panda Tech, we believe in delivering high-performance products that offer durability, style, and seamless functionality. Whether it’s crystal-clear sound, fast charging, or smart solutions, our goal is to keep you connected and ahead in the digital world.
            </p>
            <p>
              <strong>Join us on this journey of innovation and excellence—where technology meets lifestyle!</strong>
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
          .about-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
          }
          .about-heading {
            text-align: center;
            font-size: 2rem;
            font-weight: bold;
            margin-bottom: 20px;
            color: #333;
          }
          .about-img {
            width: 100%;
            border-radius: 10px;
          }
          .about-text {
            text-align: justify;
            font-size: 1.1rem;
            line-height: 1.6;
            color: #555;
          }
        `}
      </style>
    </Layout>
  );
};

export default About;

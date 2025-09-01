import React from "react";
import { Link } from "react-router-dom";
import useCategory from "../hooks/useCategory";
import Layout from "../components/Layout/Layout";

const Categories = () => {
  const categories = useCategory();

  return (
    <Layout title={"All Categories - Panda Tech"}>
      {/* Banner Image */}
      <div className="banner-container">
        <img
          src="/images/categories-banner.jpg" 
          alt="Categories Banner"
          className="banner-img"
        />
      </div>

      {/* Categories Section */}
      <div className="container categories-container">
        <h2 className="categories-heading">Explore Our Categories</h2>
        <div className="row">
          {categories.map((c) => (
            <div className="col-md-4 col-sm-6 mt-4" key={c._id}>
              <div className="category-card">
                <Link to={`/category/${c.slug}`} className="category-link">
                  {c.name}
                </Link>
              </div>
            </div>
          ))}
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
          .categories-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            text-align: center;
          }
          .categories-heading {
            font-size: 2rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 20px;
          }
          .category-card {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease-in-out;
            text-align: center;
          }
          .category-card:hover {
            transform: translateY(-5px);
          }
          .category-link {
            text-decoration: none;
            font-size: 1.2rem;
            font-weight: bold;
            color: #007bff;
            display: block;
          }
          .category-link:hover {
            color: #0056b3;
          }
        `}
      </style>
    </Layout>
  );
};

export default Categories;

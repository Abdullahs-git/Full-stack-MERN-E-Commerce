import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/CategoryProductStyles.css";
import axios from "axios";

const CategoryProduct = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState({});

  useEffect(() => {
    if (params?.slug) getProductsByCategory();
  }, [params?.slug]);

  const getProductsByCategory = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/product-category/${params.slug}`
      );
      setProducts(data?.products);
      setCategory(data?.category);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout title={`Category - ${category?.name}`}>
      {/* Banner Image */}
      <div className="banner-container">
        <img
          src="/images/categories-banner.jpg" 
          alt="Category Banner"
          className="banner-img"
        />
      </div>

      {/* Category Products Section */}
      <div className="container mt-3 category-container">
        <h2 className="text-center category-heading">Category - {category?.name}</h2>
        <h6 className="text-center category-subheading">{products?.length} Products Found</h6>

        <div className="row">
          <div className="col-md-9 offset-md-1">
            <div className="d-flex flex-wrap justify-content-center">
              {products?.map((p) => (
                <div className="product-card" key={p._id}>
                  <img
                    src={`/api/v1/product/product-photo/${p._id}`}
                    className="product-img"
                    alt={p.name}
                  />
                  <div className="product-info">
                    <h5 className="product-title">{p.name}</h5>
                    <h5 className="product-price">
                      {p.price.toLocaleString("en-PK", {
                        style: "currency",
                        currency: "PKR",
                      })}
                    </h5>
                    <p className="product-description">
                      {p.description.substring(0, 60)}...
                    </p>
                    <button
                      className="btn btn-info details-btn"
                      onClick={() => navigate(`/product/${p.slug}`)}
                    >
                      More Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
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
          .category-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
          }
          .category-heading {
            font-size: 2rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
          }
          .category-subheading {
            font-size: 1.2rem;
            color: #666;
            margin-bottom: 20px;
          }
          .product-card {
            background: #fff;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease-in-out;
            width: 280px;
            margin: 15px;
            overflow: hidden;
            text-align: center;
            padding: 15px;
          }
          .product-card:hover {
            transform: translateY(-5px);
          }
          .product-img {
            width: 100%;
            height: 180px;
            object-fit: cover;
            border-radius: 10px;
          }
          .product-info {
            padding: 15px;
          }
          .product-title {
            font-size: 1.3rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 5px;
          }
          .product-price {
            font-size: 1.2rem;
            font-weight: bold;
            color: #007bff;
            margin-bottom: 10px;
          }
          .product-description {
            font-size: 1rem;
            color: #666;
            margin-bottom: 15px;
          }
          .details-btn {
            font-size: 1rem;
            font-weight: bold;
            background-color: #007bff;
            color: #fff;
            padding: 8px 15px;
            border-radius: 5px;
            transition: background 0.3s ease-in-out;
          }
          .details-btn:hover {
            background-color: #0056b3;
          }
        `}
      </style>
    </Layout>
  );
};

export default CategoryProduct;

import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { useCart } from "../context/cart";
import { useAuth } from "../context/auth";
import { useNavigate } from "react-router-dom";
import DropIn from "braintree-web-drop-in-react";
import axios from "axios";
import toast from "react-hot-toast";
import "../styles/CartStyles.css";

const CartPage = () => {
  const [auth] = useAuth();
  const [cart, setCart] = useCart();
  const [clientToken, setClientToken] = useState("");
  const [instance, setInstance] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const totalPrice = () =>
    cart
      ?.reduce((total, item) => total + item.price, 0)
      .toLocaleString("en-PK", {
        style: "currency",
        currency: "PKR",
      });

  const removeCartItem = (pid) => {
    const updatedCart = cart.filter((item) => item._id !== pid);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getToken = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/braintree/token");
      setClientToken(data?.clientToken);
    } catch (error) {
      console.error("Error fetching payment token", error);
    }
  };

  useEffect(() => {
    getToken();
  }, [auth?.token]);

  const handlePayment = async () => {
    try {
      setLoading(true);
      const { nonce } = await instance.requestPaymentMethod();
      await axios.post("/api/v1/product/braintree/payment", { nonce, cart });

      setCart([]);
      localStorage.removeItem("cart");
      navigate("/dashboard/user/orders");
      toast.success("Payment Completed Successfully");
    } catch (error) {
      console.error("Payment failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="cart-container">
        <h2 className="cart-title">
          {auth?.user ? `Hello, ${auth.user.name}` : "Hello, Guest"}
        </h2>
        <p className="cart-subtitle">
          {cart.length
            ? `You have ${cart.length} item(s) in your cart.`
            : "Your cart is empty."}
        </p>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((product) => (
              <div className="cart-item" key={product._id}>
                <img
                  src={`/api/v1/product/product-photo/${product._id}`}
                  alt={product.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h4>{product.name}</h4>
                  <p>{product.description.substring(0, 50)}...</p>
                  <p className="cart-item-price">Rs {product.price}</p>
                </div>
                <button
                  className="cart-remove-btn"
                  onClick={() => removeCartItem(product._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Cart Summary</h3>
            <hr />
            <p>Total: <strong>{totalPrice()}</strong></p>

            {auth?.user?.address ? (
              <div className="cart-address">
                <p><strong>Delivery Address:</strong> {auth.user.address}</p>
                <button
                  className="btn-update"
                  onClick={() => navigate("/dashboard/user/profile")}
                >
                  Update Address
                </button>
              </div>
            ) : (
              <button
                className="btn-login"
                onClick={() => navigate(auth?.token ? "/dashboard/user/profile" : "/login", { state: "/cart" })}
              >
                {auth?.token ? "Update Address" : "Login to Checkout"}
              </button>
            )}

            {clientToken && auth?.token && cart.length > 0 && (
              <>
                <DropIn
                  options={{ authorization: clientToken, paypal: { flow: "vault" } }}
                  onInstance={(instance) => setInstance(instance)}
                />
                <button
                  className="btn-pay"
                  onClick={handlePayment}
                  disabled={loading || !instance || !auth?.user?.address}
                >
                  {loading ? "Processing..." : "Make Payment"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;

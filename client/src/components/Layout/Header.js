import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../context/auth";
import toast from "react-hot-toast";
import SearchInput from "../Form/SearchInput";
import useCategory from "../../hooks/useCategory";
import { useCart } from "../../context/cart";
import { Badge } from "antd";

const Header = () => {
  const [auth, setAuth] = useAuth();
  const [cart] = useCart();
  const categories = useCategory();

  const handleLogout = () => {
    setAuth({
      ...auth,
      user: null,
      token: "",
    });
    localStorage.removeItem("auth");
    toast.success("Logout Successfully");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarTogglerDemo01"
            aria-controls="navbarTogglerDemo01"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
            <Link to="/" className="navbar-brand logo">
              🐼 Panda Tech
            </Link>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <SearchInput />
              <li className="nav-item">
                <NavLink to="/" className="nav-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to={"/categories"}
                  data-bs-toggle="dropdown"
                >
                  Categories
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to={"/categories"}>
                      All Categories
                    </Link>
                  </li>
                  {categories?.map((c) => (
                    <li key={c.slug}>
                      <Link className="dropdown-item" to={`/category/${c.slug}`}>
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              {!auth?.user ? (
                <>
                  <li className="nav-item">
                    <NavLink to="/register" className="nav-link">
                      Register
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/login" className="nav-link">
                      Login
                    </NavLink>
                  </li>
                </>
              ) : (
                <li className="nav-item dropdown">
                  <NavLink
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    {auth?.user?.name}
                  </NavLink>
                  <ul className="dropdown-menu">
                    <li>
                      <NavLink
                        to={`/dashboard/${auth?.user?.role === 1 ? "admin" : "user"}`}
                        className="dropdown-item"
                      >
                        Dashboard
                      </NavLink>
                    </li>
                    <li>
                      <NavLink onClick={handleLogout} to="/login" className="dropdown-item">
                        Logout
                      </NavLink>
                    </li>
                  </ul>
                </li>
              )}
              <li className="nav-item">
                <NavLink to="/cart" className="nav-link cart-link">
                  <Badge count={cart?.length} showZero offset={[10, -5]}>
                    <span className="cart-icon">🛒</span> <span className="cart-text">Cart</span>
                  </Badge>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <style>
        {`
          /* Navbar Styling */
          .custom-navbar {
            background: #222;
            padding: 10px 20px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          }

          /* Brand Logo */
          .logo {
            font-size: 24px;
            font-weight: bold;
            color: #fff !important;
            text-decoration: none;
            transition: color 0.3s ease-in-out;
          }

          .logo:hover {
            color: #23d160 !important;
          }

          /* Navbar Links */
          .navbar-nav .nav-link {
            color: #fff !important;
            font-size: 15px;
            padding: 10px 15px;
            transition: color 0.3s ease-in-out, background 0.3s ease-in-out;
          }

          .navbar-nav .nav-link:hover {
            background: #28a745;
            color: white !important;
            border-radius: 5px;
          }

          /* Dropdown Styling */
          .dropdown-menu {
            background: #333;
            border-radius: 5px;
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
          }

          .dropdown-menu .dropdown-item {
            color: white;
            padding: 10px;
            transition: background 0.3s ease-in-out;
          }

          .dropdown-menu .dropdown-item:hover {
            background: #28a745;
          }

          /* Cart Styling */
          .cart-link {
            font-size: 20px;
            font-weight: bold;
            color: white !important;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .cart-link:hover {
            color: #28a745 !important;
          }

          .cart-icon {
            font-size: 22px;
          }

          .cart-text{
            color: #fff !important;
          }

          /* Badge Styling */
          .ant-badge-count {
            background: #dc3545 !important;
            color: white !important;
            font-size: 12px;
            font-weight: bold;
            border-radius: 50%;
            padding: 4px 8px;
          }
        `}
      </style>
    </>
  );
};

export default Header;

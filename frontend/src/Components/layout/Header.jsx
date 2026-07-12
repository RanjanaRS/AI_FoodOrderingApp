import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Search from "./Search";
import "../../App.css";
import { useSelector } from "react-redux";
const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
const { user, isAuthenticated } = useSelector((state) => state.user);

  return (
    <>
      <nav className="navbar row sticky-top">
        {/* logo */}
        <div className="col-12 col-md-3">
          <Link to="/">
            <img src="/images/logo.webp" alt="logo" className="logo" />
          </Link>
        </div>

        {/* search bar and search icon */}

        <div className="col-12 col-md-6 mt-2 mt-md-0">
          <Routes>
            <Route path="/" element={<Search />} />
            <Route path="/eats/stores/search/:keyword" element={<Search />} />
          </Routes>
        </div>

        {/* Login */}
        <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
          {/* ml-> margin left (3unit from left) */}
          <Link to="/cart" style={{ textDecoration: "none" }}>
            <span className="ml-3" id="cart">
              Cart
            </span>
            <span className="ml-1" id="cart_count">
            {cartItems?.reduce(
                (total, item) => total + item.quantity,
                0
              )}
            </span>
          </Link>
              {isAuthenticated ? (
  <Link to="/users/profile">
    <img
      src={user?.avatar?.url}
      alt={user?.name}
      width="45"
      height="45"
      style={{ borderRadius: "50%" }}
    />
  </Link>
) : (
  <Link
    to="/users/login"
    className="material-symbols-outlined web_logo"
  >
    account_circle
  </Link>
)}
            
         
        </div>
      </nav>
    </>
  );
};

export default Header;
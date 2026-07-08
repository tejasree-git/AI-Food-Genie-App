import React from "react";
import { Link, useLocation } from "react-router-dom";
import Search from "./Search";
import "../../App.css";

const Header = () => {
  const location = useLocation();

  const showSearch =
    location.pathname === "/" ||
    location.pathname.startsWith("/eats/stores/search");

  return (
    <nav className="navbar row sticky-top">
      <div className="col-12 col-md-3">
        <Link to="/">
          <img src="/images/logo.webp" alt="logo" className="logo" />
        </Link>
      </div>

      <div className="col-12 col-md-6 mt-2 mt-md-0">
        {showSearch && <Search />}
      </div>

      <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
        <Link to="/cart" style={{ textDecoration: "none" }}>
          <span className="ml-3" id="cart">Cart</span>
          <span className="ml-1" id="cart_count">2</span>
        </Link>

        <Link
          to="/users/login"
          className="material-symbols-outlined web_logo"
        >
          account_circle
        </Link>
      </div>
    </nav>
  );
};

export default Header;
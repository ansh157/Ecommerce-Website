import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navigation.css";
import mainlogo from "../../assets/main-logo.jpg";
import cartimg from "../../assets/cart-img.png"


export const Navigation = () => {
  const [menu, setMenu] = useState("shop");
  const [cartContent, setCartContent] = useState(0);

  return (
    <div className="nav">
      <img className="logoimg" src={mainlogo} alt="logo" />
      <div className="nav-titles">
        <Link
          to="/"
          onClick={() => {
            setMenu("shop");
          }}
        >
          Home {menu === "shop" ? <hr /> : <></>}{" "}
        </Link>
        <Link
          to="/men"
          onClick={() => {
            setMenu("men");
          }}
        >
          Men {menu === "men" ? <hr /> : <></>}
        </Link>
        <Link
          to="/women"
          onClick={() => {
            setMenu("women");
          }}
        >
          Women {menu === "women" ? <hr /> : <></>}
        </Link>
      </div>
      <div className="login-cart">
        <Link to="/login" className="login-btn">Login</Link>
        <div>
            <Link to="/cart"><img className="cart-logo" src={cartimg} alt="cart-img" /></Link>
            <p className="cart-content">{cartContent}</p>
        </div>
        
      </div>
    </div>
  );
};

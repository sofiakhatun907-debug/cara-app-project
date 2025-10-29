import React, { useState } from 'react';
import './Navbar.css';
import { img } from '../../img/img';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [menu, SetMenu] = useState("home");

  return (
    <div id="header">
      <Link to='/'><img src={img.logo} className='logo' alt="logo" /></Link>
      <div id="navbar">
        <Link
          to="/"
          onClick={() => SetMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/shop"
          onClick={() => SetMenu("shop")}
          className={menu === "shop" ? "active" : ""}
        >
          Shop
        </Link>

        <Link
          to="/blog"
          onClick={() => SetMenu("blog")}
          className={menu === "blog" ? "active" : ""}
        >
          Blog
        </Link>

      
          <Link
          to="/about"
          onClick={() => SetMenu("about")}
          className={menu === "about" ? "active" : ""}
        >
          About
        </Link>

        
          <Link
          to="/contact"
          onClick={() => SetMenu("contact")}
          className={menu === "contact" ? "active" : ""}
        >
          Conact
        </Link>


        {/* <a href="#"></a> */}

        
          <Link
          to="/cart"
          onClick={() => SetMenu("cart")}
          className={menu === "cart" ? "active" : ""}
        >
          <i className="fa-solid fa-bag-shopping"></i>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;

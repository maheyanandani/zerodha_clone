import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar(){
    return(
      <>
      <div className="mainDiv">
        <nav className="mainNav">
          <ul>
            <li>
              <Link to="/" className="compName"><img className="logo-img" src="https://zerodha.com/static/images/logo.svg" alt="Zerodha logo" id="logo" /></Link>
            </li>
            <li>
              <Link to="/signup" className="nav-items">Signup</Link>
            </li>
            <li>
              <Link to="/about" className="nav-items">About</Link>
            </li>
            <li>
              <Link to="/products" className="nav-items">Products</Link>
            </li>
            <li>
              <Link to="/pricing" className="nav-items">Pricing</Link>
            </li>
            <li>
              <Link to="/support" className="nav-items">Support</Link>
            </li>
          </ul>
        </nav>
      </div>
      </>
    )
}

export default Navbar;
import React from "react";
import "./Home.css";  

function Hero(){
    return(
        <div className="heroSection">
        <img src="/assets/heroHomeImageZerodha.svg" alt="mainImgZerodha" className="landingImage"/>
        <p id="main-head">Invest in everything</p>
        <p id="sec-head">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <a class="signup-btn">Sign up for Free</a>
        </div>
    )
}

export default Hero;
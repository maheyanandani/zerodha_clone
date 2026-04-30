import "./Products.css";
import React from "react";

function Hero(){
    return(
        <>
        <div className="education-sec">
            <div>
                <img src="/assets/products-kite.png" alt="kite-product" className="kiteImg" />
            </div>
            <div>
                <p className="education-heading">Kite</p>
                <p className="education-content">Our ultra-fast flagship trading platform with <br/> streaming market data, advanced charts, an <br/> elegant UI, and more. Enjoy the Kite <br/> experience seamlessly on your Android and <br/> iOS devices.</p>
                 <a href="#">Try Demo <i class="fa-solid fa-arrow-right"></i></a> &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp; <a href="#">Learn More<i class="fa-solid fa-arrow-right"></i></a><br/><br/>
                 <a src="#"><img src="/assets/google-play-badge.svg" className="store-img" /></a> &nbsp; &nbsp; <a href="#"><img className="store-img" src="/assets/appstore-badge.svg" /></a>
            </div>

        </div>
        </>
    )
}

export default Hero;
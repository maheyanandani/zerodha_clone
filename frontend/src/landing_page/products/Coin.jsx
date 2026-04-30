import "./Products.css";
import React from "react";

function Coin(){
    return(
        <>
        <div className="education-sec">
            <div>
                <img src="/assets/products-coin.png" alt="kite-product" className="kiteImg" />
            </div>
            <div>
                <p className="education-heading">Coin</p>
                <p className="education-content">Buy direct mutual funds online, commission- <br/> free, delivered directly to your Demat <br/> account. Enjoy the investment experience <br/> on your Android and iOS devices.</p>
                 <a href="#"> Coin <i class="fa-solid fa-arrow-right"></i></a><br/><br/>
                 <a src="#"><img src="/assets/google-play-badge.svg" className="store-img" /></a> &nbsp; &nbsp; <a href="#"><img className="store-img" src="/assets/appstore-badge.svg" /></a>
            </div>
        </div>
        </>
    )
}

export default Coin;
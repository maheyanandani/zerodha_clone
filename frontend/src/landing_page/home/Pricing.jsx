import React from "react";
import "./Home.css";

function Pricing(){
    return(
        <>
        <div className="pricingSection">
            <div className="pricing">
                <p className="pricing-head">Unbeatable pricing</p>
                <p className="pricing-content">We pioneered the concept of discount broking and price <br/>
                transparency in India. Flat fees and no hidden charges.</p>

                <a href="#" className="photosec-btn">See Pricing <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div className="prices">
                <div className="price-styling"><img src="/assets/pricing-eq.svg" alt="prices" className="pricingImg"/><small>Free account<br/> opening</small></div>
                <div className="price-styling"><img src="/assets/pricing-eq.svg" alt="prices" className="pricingImg" /><small>Free equity delivery<br/> and direct mutual funds</small></div>
                <div className="price-styling"><img src="/assets/other-trades.svg" alt="prices" className="pricingImg" /><small>Intraday and<br/> F&O </small></div>
            </div>
        </div>
        </>
    )
}

export default Pricing;
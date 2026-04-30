import "./Products.css";
import React from "react";

function Console(){
    return(
        <>
        <div className="education-sec">
            <div>
                <p className="education-heading">Console</p>
                <p className="education-content">The central dashboard for your Zerodha <br/> account. Gain insights into your trades and <br/> investments with in-depth reports and <br/> visualisations..</p>
                 <a href="#">Learn More <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div>
                <img src="/assets/products-console.png" alt="kite-product" className="kiteImg" />
            </div>
        </div>
        </>
    )
}

export default Console;
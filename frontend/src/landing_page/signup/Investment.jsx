import React from "react";
import "./signup.css";

function Investment(){
    return(
        <>
        <div className="invstmain-div">
            <p  className="investment-head">Investment options with Zerodha demat account</p>
            <div className="investment-div">
                <div className="options-div">
                     <img src="/assets/stocks-acop.svg" className="investment-img" alt="stocks" />
                     <div>
                     <p className="investments-options">Stocks</p>
                     <p>Invest in all exchange-listed <br/>securities</p>
                     </div>
                </div>
                <div className="options-div">
                    <img src="/assets/mf-acop.svg" className="investment-img" alt="mf" />
                    <div>
                    <p className="investments-options">Mutual funds</p>
                    <p>Invest in commission-free direct <br/> mutual funds</p>
                    </div> 
                </div>
                <div className="options-div">
                    <img src="/assets/ipo-acop.svg" className="investment-img" alt="ipo" />
                    <div>
                    <p className="investments-options">IPO</p>
                    <p>Apply to the latest IPOs instantly <br/> via UPI</p>
                    </div>
                </div>
                <div className="options-div">
                    <img src="/assets/fo-acop.svg" className="investment-img" alt="fo" />
                    <div>
                    <p className="investments-options">Future & options</p>
                    <p>Hedge and mitigate market risk <br/> through simplified F&O trading</p>
                    </div>
                </div>
            </div>
            <br/>
                <a href="#" className="accountinvst-btn">Explore Investments</a>
        </div>
        </>
    )
}

export default Investment;
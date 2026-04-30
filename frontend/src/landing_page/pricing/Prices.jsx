import "./Pricing.css";

export default function Prices(){
    return(
        <>
        <div className="price-div">
            <div className="prices-pricing">
                <img src="/assets/pricing-eq.svg" alt="0 price" className="pricing-img" />
                <p className="prices-head">Free Equity Delivery</p>
                <span className="prices-cont">All equity delivery investments (NSE, BSE),<br/> are absolutely free — ₹ 0 brokerage.</span>
            </div>
            <div className="prices-pricing">
                <img src="/assets/other-trades.svg" alt="20 price" className="pricing-img" />
                <p className="prices-head">Intraday and F&O trades.</p>
                <span className="prices-cont">Flat ₹ 20 or 0.03% (whichever is lower) per<br/> executed order on intraday trades across <br/> equity, currency, and commodity trades. Flat <br/>₹20 on all option trades.</span>
            </div>
            <div className="prices-pricing">
                <img src="/assets/pricing-eq.svg" alt="0 price" className="pricing-img" />
                <p className="prices-head">Free Direct MF</p>
                <span className="prices-cont">All direct mutual fund investments are <br/> absolutely free — ₹ 0 commissions & DP <br/>charges.</span>
            </div> 
        </div>
        </>
    )
}
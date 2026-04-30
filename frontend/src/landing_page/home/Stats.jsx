import "./Home.css";
import React from "react";

function Stats(){
    return(
        <>
        <div className="statsSection">
            <div className="textSection">
                <p id="firstHeading">Trust with confidence</p><br/>
                <span className="stats-head">Customer-first always </span>
                <p className="stats-content">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 <br/>
                lakh crores of equity investments, making us India’s <br/>
                largest broker; contributing to 15% of daily retail  <br/>
                exchange volumes in India.</p>

                <span className="stats-head">No spam or gimmicks</span><br/>
                <p className="stats-content">No gimmicks, spam, "gamification", or annoying push <br/>
                notifications. High quality apps that you use at your <br/>
                pace, the way you like. Our philosophies.</p><br/>

                <span className="stats-head">The Zerodha universe </span><br/>
                <p className="stats-content">Not just an app, but a whole ecosystem. Our investments <br/>
                in 30+ fintech startups offer you tailored services <br/>
                specific to your needs.</p><br/>

                <span className="stats-head">Do better with money </span><br/>
                <p className="stats-content">With initiatives like Nudge and Kill Switch, we don't just <br/>
                facilitate transactions, but actively help you do better <br/>
                with your money.</p>
            </div>
            <div className="photoSection" >
                <img src="/assets/ecosystem.png" alt="ecosystem" className="ecosystemImg"/>
                <div className="photosec-div">
                <a className="photosec-btn" href="#">Explore our Products <i class="fa-solid fa-arrow-right"></i> </a> &nbsp; &nbsp; &nbsp; &nbsp; <a className="photosec-btn" href="#">Try Kite Demo <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
        <div className="media-section">
          <a href="#"><img src="/assets/press-logos.png" alt="press logos" className="presslogos"/></a>
        </div>
        </>
    )
}

export default Stats;
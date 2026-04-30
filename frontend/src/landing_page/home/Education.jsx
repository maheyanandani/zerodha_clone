import "./Home.css";
import React from "react";

function Education(){
    return(
        <>
        <div className="education-sec">
            <div>
                <img src="/assets/index-education.svg" alt="education" className="educationImg" />
            </div>
            <div>
                <p className="education-heading">Free and open market education</p>
                <p className="education-content">Varsity, the largest online stock market education book in the world <br/>
                 covering everything from the basics to advanced trading.</p>
                 <a href="#" className="photosec-btn">Varsity<i class="fa-solid fa-arrow-right"></i></a>
                 <p className="education-content">TradingQ&A, the most active trading and investment community <br/>
                     in India for all your market related queries</p>
                 <a href="#" className="photosec-btn">Trading Q&A<i class="fa-solid fa-arrow-right"></i></a>    
            </div>
        </div>
        </>
    )
}

export default Education;
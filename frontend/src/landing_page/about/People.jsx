import React from "react";
import "./About.css";

function People(){
    return(
        <>
        <h2>People</h2>
        <div className="people-div">
            <div className="people-row">
                <div className="founder-profile"> 
                <img src="/assets/nithin-kamath.jpg" alt="Nithin" className="people-img-founder" />
                <p>Nithin Kamath</p>
                <a>Founder , CEO</a>
                </div>
                <div>
                <p className="about-founder">Nithin bootstrapped and founded Zerodha in 2010 to overcome the <br/> hurdles he faced during his decade long stint as a trader. Today, <br/> Zerodha has changed the landscape of the Indian broking industry.</p>
                <p className="about-founder">He is a member of the SEBI Secondary Market Advisory Committee <br/> (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                <p className="about-founder">Playing basketball is his zen.</p>
                <p className="about-founder">Connect on <a href="#">Homepage</a> / <a href="#">TradingQnA</a>/ <a href="#">Twitter</a></p>
                </div>
            </div>
            <div className="people-row-one">
                <div className="about-people"><img src="/assets/Nikhil.jpg" alt="nikhil" className="people-img"/><p>Nikhil Kamath</p><a>Co-Founder & CFO</a></div>
                <div className="about-people"><img src="/assets/Kailash.jpg" alt="kailash" className="people-img"/><p>Dr. Kailash Nadh</p><a>CTO</a></div>
                <div className="about-people"><img src="/assets/Venu.jpg" className="people-img" alt="Venu"/><p>Venu Madhav</p><a>COO</a></div>
            </div>
            <div className="people-row-two">
                <div className="about-people"><img src="/assets/Seema.jpg" className="people-img" alt="Seema"/><p>Seema Patil</p><a>Director</a></div>
                <div className="about-people"><img src="/assets/karthik.jpg" className="people-img" alt="karthik"/><p>Karthik Rangappa</p><a>Cheif of Education</a></div>
                <div className="about-people"><img src="/assets/Austin.jpg" className="people-img" alt="Austin"/><p>Austin Prakesh</p><a>Director Strategy</a></div>
            </div>
        </div>
        </>
    )
}

export default People;
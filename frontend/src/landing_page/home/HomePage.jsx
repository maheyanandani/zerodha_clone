import React from "react";
import "./Home.css";
import Hero from "./hero";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./education";
import OpenAccount from "./OpenAccount";


function HomePage(){
    return(
        <>
        <Hero />
        <Stats />
        <Pricing/>
        <Education />
        <OpenAccount />
        </>
    )
}

export default HomePage;
import React from "react";
import './Hero.css';
import sofa from '../../Assets/Sofa1.png';
const Hero = () => {

    return(
        <div className="hero">
            <div className="hero-left">
                <h1>Crafting Your Comfort</h1>
                <p>Handcrafted from sustainable oak</p>
               

                <div className="hero-latest-btn">
                    <div>Latest Collection</div>
                    <img src="https://cdn-icons-png.flaticon.com/512/271/271228.png" alt="arrow" />
                </div>
            </div>
            <div className="hero-right">
              <img src= {sofa} alt="Modern Sofa" />
            </div>
        </div>
    );
}
export default Hero;
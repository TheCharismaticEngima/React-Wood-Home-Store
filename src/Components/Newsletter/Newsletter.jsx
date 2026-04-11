import React from "react";
import './Newsletter.css';

const Newsletter = () => {

    return(
        <div className="newsletter">
            <h1>GET EXCLUSIVE OFFERS ON YOUR EMAIL</h1>
            <p>Suscribe to our newsletter and stay updated</p>

            <div className="newsletter-input">
                <input type="email" placeholder=" Your Email ID" />
                <button>SUBSCRIBE</button>
            </div>
        </div>
    );
}
export default Newsletter;
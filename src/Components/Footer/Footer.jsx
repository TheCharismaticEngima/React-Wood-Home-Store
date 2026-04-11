import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { woodContext } from "../../Context/ShopContext";
import './Footer.css';

const Footer = () => {
    const { setMenu } = useContext(woodContext);

    return(
        <div className="footer">
             <div className="footer-logo">
                <img src="https://cdn-icons-png.freepik.com/512/1198/1198368.png" alt="Logo" />
                <p>WOOD<span>HOME</span></p>
             </div>

             <div className="nav-menu">
                <ul>
                    <li>
                        <Link to="/" onClick={() => {setMenu("shop"); window.scrollTo(0,0);}}>Shop</Link>
                    </li>
                    <li>
                        <Link to="/living" onClick={() => {setMenu("living"); window.scrollTo(0,0);}}>Living</Link>
                    </li>
                    <li>
                        <Link to="/bedroom" onClick={() => {setMenu("bedroom"); window.scrollTo(0,0);}}>Bedroom</Link>
                    </li>
                    <li>
                        <Link to="/decor" onClick={() => {setMenu("decor"); window.scrollTo(0,0);}}>Decor</Link>
                    </li>
                </ul>
             </div>

             <div className="social-media">
                {/* Instagram */}
                <a href="https://instagram.com/woodhome" target="_blank" rel="noopener noreferrer">
                    <img src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" alt="Instagram" />
                </a>
                
                {/* Pinterest */}
                <a href="https://pinterest.com/woodhome" target="_blank" rel="noopener noreferrer">
                    <img src="https://cdn-icons-png.flaticon.com/512/145/145808.png" alt="Pinterest" />
                </a>
                
                {/* WhatsApp */}
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                    <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" alt="WhatsApp" />
                </a>
             </div>

             <div className="copyright-text">
                Copyright @ 2026 Woodhome Store - All Rights Reserved 
             </div>
        </div>
    );
}
export default Footer;
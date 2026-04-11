import React, {useContext} from "react";



import './Navbar.css';



import { Link } from "react-router-dom";



import { woodContext } from "../../Context/ShopContext";







const Navbar = () => {



    const {menu, setMenu, cartItems} = useContext(woodContext);



    const getaTotalCartItems = () => {



        let totalItem = 0;



        for (const item in cartItems){



            if(cartItems[item]>0){



                totalItem += cartItems[item];



            }



        }



        return totalItem;



    }



    return (



        <div className="navbar">



            {/* Layer 2: Logo Group */}



            <div className="nav-logo">



                <Link to="/">



                    <img src="https://cdn-icons-png.freepik.com/512/1198/1198368.png" alt="Logo" />



                    <p>WOOD<span>HOME</span></p>



                </Link>



            </div>







            {/* Layer 2: Navigation Links */}



            <ul className="nav-menu">



                <li onClick={() => {setMenu("shop")}}>



                    <Link to='/'>Shop</Link>



                    {menu === "shop"? <hr /> : <></>}



                </li>



                <li onClick={() => {setMenu("living")}}>



                    <Link to='/living'>Living</Link>



                    {menu === "living"? <hr /> : <></>}



                </li>



                <li onClick={() => {setMenu("bedroom")}}>



                    <Link to='/bedroom'>Bedroom</Link>



                    {menu === "bedroom"? <hr />: <></>}



                </li>



                <li onClick={() => {setMenu("decor")}}>



                    <Link to='/decor'>Decor</Link>



                    {menu === "decor"? <hr /> : <></>}



                </li>



            </ul>







            {/* Layer 2: Actions Group */}



            <div className="nav-login-cart">



                <Link to='/LoginSignup'><button>Login</button></Link>



                <div className="nav-cart-wrapper">



                    <Link to='/cart'>



                        <img src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" alt="cart" />



                    </Link>



                    <div className="nav-cart-count">{getaTotalCartItems()}</div>



                </div>



            </div>



        </div>



    );



}







export default Navbar;
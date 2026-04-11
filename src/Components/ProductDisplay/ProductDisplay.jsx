import React from "react";
import './ProductDisplay.css';
import { useContext } from "react";
import { woodContext } from "../../Context/ShopContext";

const ProductDisplay = (props) => {
    const {product} = props;
    const { addToCart } = useContext(woodContext);
    return(
        <div className="productdisplay">
            <div className="productdisplay-left">
                <img src={product.image} alt="" />
            </div>
            <div className="productdisplay-right">
                <h1>{product.name}</h1>
                <div className="price">
                    <p>${product.old_price}</p>
                    <p>${product.new_price}</p>
                </div>
                <div className="description">
                    <p>Handcrafted premium wood furniture, designed to bring comfort 
                     and elegance to your modern home.</p>
                </div>

                <div className="cart-button">
                    <button onClick={() => {addToCart(product.id)}}>ADD TO CART</button>
                </div>
            </div>
        </div>
    );
}

export default ProductDisplay;
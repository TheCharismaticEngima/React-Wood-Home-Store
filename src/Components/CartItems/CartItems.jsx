import React, { useContext } from "react";
import { woodContext } from "../../Context/ShopContext";
import './CartItems.css';

const CartItems = () => {
    const { all_furniture, cartItems, removeFromCart, getTotalCartAmount } = useContext(woodContext);
    
    return (
        <div className="cart-items">
            {/* Headers omitted for brevity */}
            {all_furniture.map((e) => {
                if (cartItems[e.id] > 0) {
                    return (
                        <div key={e.id} className="card-items-list">
                            <img src={e.image} alt="" />
                            <p>{e.name}</p>
                            <p>${e.new_price}</p>
                            <button className="card-items-quantity">{cartItems[e.id]}</button>
                            <p>${e.new_price * cartItems[e.id]}</p>
                            <p className="remove-icon" onClick={() => removeFromCart(e.id)}>X</p>
                        </div>
                    );
                }
                return null;
            })}

            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Totals</h1>
                    <div>
                        <div className="cartitems-total-item">
                            <p>Subtotal</p>
                            <p>${getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <p>Shipping Fee</p>
                            <p>Free</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <h3>Total</h3>
                            <h3>${getTotalCartAmount()}</h3>
                        </div>
                    </div>
                    <button className="checkout-btn">PROCEED TO CHECKOUT</button>
                </div>
            </div>
        </div>
    );
}

export default CartItems;
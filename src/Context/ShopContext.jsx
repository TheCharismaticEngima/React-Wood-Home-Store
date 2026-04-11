import React, { createContext, useState } from "react";



import all_furniture from "../Assets/furniture_data";







const getDefaultCart = () => {



    let cart = {};



    for (let index = 0; index < all_furniture.length + 1; index++) {



        cart[index] = 0;



    }



    return cart;



}







export const woodContext = createContext(null);







const ShopContextProvider = (props) => {



    const [cartItems, setcartItems] = useState(getDefaultCart());

    const [menu, setMenu] = useState("shop");







    const addToCart = (itemId) => {



        setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));



    }







    const removeFromCart = (itemId) => {



        setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));



    }







    // Fixed: Logic to calculate the total price



    const getTotalCartAmount = () => {



        let totalAmount = 0;



        for (const item in cartItems) {



            if (cartItems[item] > 0) {



                let itemInfo = all_furniture.find((product) => product.id === Number(item));



                totalAmount += itemInfo.new_price * cartItems[item];



            }



        }



        return totalAmount;



    }







    // Fixed: Logic to count total items for the Navbar icon



    const getTotalCartItems = () => {



        let totalItem = 0;



        for (const item in cartItems) {



            if (cartItems[item] > 0) {



                totalItem += cartItems[item];



            }



        }



        return totalItem;



    }







    const contextValue = { 



        all_furniture, 



        cartItems, 



        addToCart, 



        removeFromCart, 



        getTotalCartAmount, 



        getTotalCartItems,



        menu,



        setMenu



    };







    return (



        <woodContext.Provider value={contextValue}>



            {props.children}



        </woodContext.Provider>



    );



}







export default ShopContextProvider;
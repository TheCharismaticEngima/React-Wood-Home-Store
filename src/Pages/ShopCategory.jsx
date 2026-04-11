import React, { useContext } from "react";
import Item from "../Components/Item/Item";
import { woodContext } from "../Context/ShopContext";
import './CSS/ShopCategory.css';


const ShopCategory = (props) => {
    const {all_furniture} = useContext(woodContext);
    return(
        
        <div className="shopcategory">
            <div className="main-container">
            <div className="shopcategory-products">
                {all_furniture.map ((item,i) => {
                    if (props.category === item.category) {
                        return(<Item 
                        key = {i}
                        id = {item.id}
                        name = {item.name}
                        image = {item.image}
                        new_price = {item.new_price}
                        old_price = {item.old_price}

                        />
                        );
                    }
                    else {
                         return null;
                    }

                })}
            </div>
            </div>
        </div>
    );
}
export default ShopCategory;
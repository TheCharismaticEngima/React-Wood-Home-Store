import React from "react";
import './Popular.css';
import all_furniture from "../../Assets/furniture_data";
import Item from "../Item/Item";

const Popular = () => {
    return (
        <div className="popular">
            <h1>POPULAR IN LIVING ROOM</h1>
            <hr />

            <div className="popular-item">
                {/* 1. Filter the category first */}
                {all_furniture
                    .filter(item => item.category === 'living') 
                    /* 2. Slice to get only the first 4 items */
                    .slice(0, 4) 
                    /* 3. Map the remaining 4 items into components */
                    .map((item, i) => {
                        return (
                            <Item 
                                key={i}
                                id={item.id}
                                name={item.name}
                                image={item.image}
                                new_price={item.new_price}
                                old_price={item.old_price}
                            />
                        );
                    })
                }
            </div>
        </div>
    );
}

export default Popular;
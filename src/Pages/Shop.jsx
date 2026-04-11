import React from "react";
import Hero from "../Components/Hero/Hero";
import Popular from "../Components/Popular/Popular";
import NewCollection from "../Components/NewCollection/NewCollection";
import Newsletter from "../Components/Newsletter/Newsletter";


const Shop = () => {
    return(
         <>
         <Hero/>
         <div className="main-container">
         <Popular />
         <NewCollection />
         <Newsletter />
         </div>
          <div className="shop">
           
        </div>
         </>
       
    );
}
export default Shop;
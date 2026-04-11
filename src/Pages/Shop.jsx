import React from "react";
import Hero from "../Components/Hero/Hero";
import Popular from "../Components/Popular/Popular";
import NewCollection from "../Components/NewCollection/NewCollection";
import Newsletter from "../Components/Newsletter/Newsletter";
import Footer from "../Components/Footer/Footer";

const Shop = () => {
    return(
         <>
         <Hero/>
         <Popular />
         <NewCollection />
         <Newsletter />
         
          <div className="shop">
           
        </div>
         </>
       
    );
}
export default Shop;
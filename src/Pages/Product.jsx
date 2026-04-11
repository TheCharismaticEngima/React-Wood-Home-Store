import React, { useContext } from 'react';
import { woodContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrum/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import new_collections from '../Assets/New_Collection';

const Product = () => {
  // 1. Get the global furniture data from Context
  const { all_furniture } = useContext(woodContext);
  
  // 2. Get the ID from the URL (e.g., /product/12)
  const { productId } = useParams();
  
  // 3. Combine both data sources
  const allProducts = [...all_furniture, ...new_collections];
  
  // 4. Find the specific product that matches the ID
  const product = allProducts.find((e) => e.id === Number(productId));

  // 5. Safety Check: If the product isn't found yet, show a loading state
  if (!product) {
    return <div style={{padding: "100px", textAlign: "center"}}>Product Loading...</div>;
  }

  return (
    <div className='product-page-container'>
      {/* Navigation path at the top */}
      <Breadcrum product={product} />
      
      {/* The main visual area (Image, Price, Add to Cart) */}
      <ProductDisplay product={product} />
    </div>
  );
};

export default Product;
import React, { useContext } from 'react';
import { woodContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrum/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';

const Product = () => {
  // 1. Grasping the global furniture data from Context
  const { all_furniture } = useContext(woodContext);
  
  // 2. Grasping the ID from the URL (e.g., /product/12)
  const { productId } = useParams();
  
  // 3. Finding the specific product that matches the ID
  const product = all_furniture.find((e) => e.id === Number(productId));

  // 4. Safety Check: If the product isn't found yet, show a loading state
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
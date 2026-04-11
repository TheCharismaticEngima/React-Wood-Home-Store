import React from 'react';
import CartItems from '../Components/CartItems/CartItems';

const Cart = () => {
  return (
    <div className='cart-page'>
      {/* This component handles the list of products and the final bill */}
      <CartItems />
    </div>
  );
};

export default Cart;
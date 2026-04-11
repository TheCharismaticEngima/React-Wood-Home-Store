import React from 'react';
import './Breadcrum.css';
import { ChevronRight } from 'lucide-react'; 

const Breadcrum = (props) => {
    const { product } = props;

    // Safety check: Prevents the app from crashing if 'product' is still loading
    if (!product) {
        return <div className='breadcrum'>Loading...</div>;
    }

    return (
        <div className='breadcrum'>
            HOME <ChevronRight size={16} /> 
            SHOP <ChevronRight size={16} /> 
            {product.category} <ChevronRight size={16} /> 
            {product.name}
        </div>
    );
};

export default Breadcrum;
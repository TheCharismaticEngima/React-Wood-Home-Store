import React from 'react'
import './Item.css'
import { Link } from 'react-router-dom' // 1. You MUST import Link

const Item = (props) => {
  return (
    <div className='item'>
      {/* 2. Wrap the image in a Link. Note the lowercase 'product' */}
      <Link to={`/product/${props.id}`}>
        <img onClick={() => window.scrollTo(0,0)} src={props.image} alt="" />
      </Link>
      
      <p>{props.name}</p>
      <div className="item-prices">
        <div className="item-price-new">
            ${props.new_price}
        </div>
        <div className="item-price-old">
            ${props.old_price}
        </div>
      </div>
    </div>
  )
}

export default Item
import React, { useContext } from 'react'
import './Product2.css'
import { StoreContext } from '../../Context/StoreContext';

const Product2 = () => {

    const { brand_list } = useContext(StoreContext);

  return (
   <div id="product1" className="section-p1">
            <h2>Featured Products</h2>
            <p>Summer Collection New Morden Design</p>

      <div className="pro-container">
        {brand_list.map((item, index) => (
          <div className="pro" key={index}>
            <img src={item.image} alt={item.name} />
            <div className="des">
              <span>{item.brand}</span>
              <h5>{item.name}</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <h4>{item.price}</h4>
            </div>
            <a href="#" className="cart">
              <i className="fas fa-shopping-cart"></i>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product2


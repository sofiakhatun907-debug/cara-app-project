import React, { useContext } from "react";
import { StoreContext } from "../../Context/StoreContext";
import "./Product1.css";
import Shopping from "../../Pages/Shop/Sproduct/Shopping";
import { Link } from "react-router-dom";

const Product1 = () => {
  const { product_list } = useContext(StoreContext);

  return (
    <div id="product1" className="section-p1">
      <h2>Featured Products</h2>
      <p>Summer Collection New Modern Design</p>

      <div className="pro-container">
        {product_list.map((item, index) => (

        <div className="pro" key={index}>
           <Link to='/Sproduct'><img src={item.image} alt={item.name} /></Link> 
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
  );
};

export default Product1;

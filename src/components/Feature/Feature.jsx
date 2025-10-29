
import React from 'react'
import { img } from '../../img/img'
import './Feature.css'


const Feature = () => {
  return (
    <>
     <div id="feature" className="section-p1">
            <div className='fe-box'>
                 <img src={img.f1} alt="" />
                <h6>Free Shipping</h6>
            </div>
            <div className="fe-box">
                <img src={img.f2} alt=""/>
                <h6>Online Order</h6>

            </div>
            <div className="fe-box">
                <img src={img.f3} alt="" />
                <h6>Save Money</h6>

            </div>
            <div className="fe-box">
              <img src={img.f4} alt="" />
                <h6>Promotion</h6>

            </div>
            <div className="fe-box">
              <img src={img.f5} alt="" />
                <h6>Happy Sell</h6>

            </div>
            <div className="fe-box">
            <img src={img.f6} alt="" />
                <h6>Support</h6>
           </div>
        
      
     </div>
    
 </>
  )
}

export default Feature

import React from 'react'
import { img } from '../../img/img'
import './Footer.css'

const Footer = () => {

  return (
      <>
      <div className='footer section-p1'>
 <div className="col">
         
                <img className='logo' src={img.logo}/>
                <h4>Contact</h4>
                <p><strong>Address: </strong>562 Wellington Road, Street 32,San Francisco</p>
                <p><strong>Phone:</strong>+01 2222 365 /(+91) 01 2345 6789</p>
                <p><strong>Hours:</strong>10:00 - 18:00, Mon- Sat</p>
                <div className="follow">
                    <h4>Follow us</h4>
                    <div className="icon">
                        <i className="fab fa-facebook"></i>
                        <i className="fab fa-twitter"></i>
                        <i className="fab fa-instagram"></i>
                        <i className="fab fa-pinterest"></i>
                        <i className="fab fa-youtube"></i>

                    </div>
                </div>
          </div>
            
            <div className="col">
                <h4>About</h4>
                <a href="#">About us</a>
                <a href="#">Delivery Information</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">Contact us</a>
            </div>

            <div className="col">
                <h4>My Account</h4>
                <a href="#">Sign In</a>
                <a href="#">View Cart</a>
                <a href="#">My Wishlist</a>
                <a href="#">Track My Order</a>
                <a href="#">Help</a>
            </div>

            <div className="col install">
                <h4>Install App</h4>
                <p>Form App Store or Google Play</p>
                <div className="row">
                <img src={img.app} alt="" />
                    <img src={img.play} alt="" />
                </div>
                <p>Secured Payment Gateways</p>
                 <img src={img.pay} alt="" />
           </div>
                <div className="copyright">
                  <p>0 2021, Tech2 etc - HTML CSS Ecommerce Template</p>
               </div>
      </div>

    </>
  )
}

export default Footer

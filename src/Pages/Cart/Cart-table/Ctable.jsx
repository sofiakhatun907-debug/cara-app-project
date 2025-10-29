import React from 'react'
import './Ctable.css'
import { img } from '../../../img/img'


const Ctable = () => {
  return (
    <div id="cart" className="section-p1">
        <table width="100%">
            <thead>
                <tr>
                    <td>Remove</td>
                    <td>Image</td>
                    <td>Product</td>
                    <td>Price</td>
                    <td>Quantity</td>
                    <td>Subtotal</td>
                </tr>
            </thead>
            <tbody>
                <tr>
                <td><a href="#"><i className="fa-solid fa-circle-xmark"></i></a></td>
                <td><img src={img.f1}alt="" /></td>
                <td>Cartoon Astronaut T-Shirts</td>
                <td>$118.19</td>
                <td><input type="number" defaultValue="1" /></td>

                <td>$118.19</td>

                </tr>

                 <tr>
                <td><a href="#"><i className="fa-solid fa-circle-xmark"></i></a></td>
                 <td><img src={img.f1}alt="" /></td>
                <td>Cartoon Astronaut T-Shirts</td>
                <td>$118.19</td>
               <td><input type="number" defaultValue="1" /></td>

                <td>$118.19</td>

                </tr>

                 <tr>
                <td><a href="#"><i className="fa-solid fa-circle-xmark"></i></a></td>
                  <td><img src={img.f1}alt="" /></td>
                <td>Cartoon Astronaut T-Shirts</td>
                <td>$118.19</td>
              <td><input type="number" defaultValue="1" /></td>

                <td>$118.19</td>

                </tr>
            </tbody>

        </table>

    
    </div>
  )
}

export default Ctable

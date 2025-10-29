import React from 'react'
import './Aimg.css'
import { img } from '../../../img/img'

const Aimg = () => {
  return (
    <div id="about-head" class="section-p1">
          
          <img src={img.a6} alt="" />
            <div>
                <h>Who We Are?</h>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi rerum consequuntur obcaecati dolore! Commodi beatae quia ratione sit, animi, illum quos explicabo totam laborum aliquam, veritatis laudantium atque iste aperiam. Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, accusantium corrupti quos provident ipsum exercitationem temporibus! Nulla impedit perferendis esse vel iusto similique. Distinctio quas architecto laudantium fugiat dolore mollitia.</p>

                <abbr title="">Create stunning images with as much or as little control as you like thanks to a choice of Basic and Creative modes.</abbr>
                <br/><br/>

                <marquee bgcolor="#ccc">Create stunning images with as much or as little control as you like thanks to a choice of basic and Creative modes.</marquee>
            </div>

  
      
    </div>
  )
}

export default Aimg

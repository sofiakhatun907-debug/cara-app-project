import React, { useState } from 'react';
import { img } from '../../../img/img';
import './Shopping.css';

const Shopping = () => {
  const smallImages = [img.product_1, img.product_2, img.product_3, img.product_4];
  const [mainImg, setMainImg] = useState(img.product_1); // ✅ store main image in state
  const [quantity, setQuantity] = useState(1);

  return (
    <div id="prodetails" className="section-p1">
      {/* Product Images */}
      <div className="single-pro-image">
        <img src={mainImg} width="100%" id="mainImg" alt="product" />
        <div className="small-img-group">
          {smallImages.map((src, index) => (
            <div className="small-img-col" key={index}>
              <img
                src={src}
                width="100%"
                className="small-img"
                alt={`product ${index + 1}`}
                onClick={() => setMainImg(src)} // ✅ change image on click
              />
            </div>
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div className="single-pro-details">
        <h6>Home / T-Shirt</h6>
        <h4>Men's Fashion T Shirt</h4>
        <h2>$139.00</h2>

        <select>
          <option>Select Size</option>
          <option>XL</option>
          <option>XXL</option>
          <option>Small</option>
          <option>Large</option>
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)} // ✅ controlled input
        />

        <button className="normal">Add To Cart</button>

        <h4>Product Details</h4>
        <span>
          The Gildon Ultra T-shirt is made from a substantial 6.0 oz. per sq. yd. fabric constructed
          from 100% cotton. This classic fit preshrunk jersey knit provides unmatched comfort with
          each wear. Featuring a taped neck and shoulder, and a seamless double-needle collar, and
          available in a range of colors, it offers it all in the ultimate head-turning package.
        </span>
      </div>
    </div>
  );
};

export default Shopping;

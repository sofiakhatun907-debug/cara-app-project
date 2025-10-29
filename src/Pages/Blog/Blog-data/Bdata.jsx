import React, { useContext } from 'react';
import './Bdata.css';
import { StoreContext } from '../../../Context/StoreContext';

const Bdata = () => {
  const { blog_list } = useContext(StoreContext); 

  return (
    <div id="blog">
      {blog_list.map((item, index) => (
        <div className="blog-box" key={index}>
          <div className="blog-img">
            <img src={item.image} alt={item.name} />
          </div>
          <div className="blog-details">
            <h4>{item.name}</h4>
            <p>{item.text}</p>
            <a href="#">{item.tagline}</a>
            <h1>{item.date}</h1>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Bdata;

import React, { useContext } from 'react';
import './Fdetails.css'
import { StoreContext } from '../../../../Context/StoreContext';

const Fdetails = () => {
  const { people_list } = useContext(StoreContext);

  return (
    <div id="form-details">
      <form action="">
        <span>LEAVE A MESSAGE</span>
        <h2>We love to hear from you</h2>
        <input type="text" placeholder="Your name" />
        <input type="text" placeholder="E-mail" />
        <input type="text" placeholder="Subject" />
        <textarea cols="30" rows="10" placeholder="Your Message"></textarea>
        <button className="normal">Submit</button>
      </form>

      <div className="people">
        {people_list.map((item, index) => (
          <div key={index}>
            <img src={item.image} alt={item.name} />
            <p>
              <span>{item.name}</span>
              {item.title}
              <br />
              {item.phone} <br />
              {item.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Fdetails;

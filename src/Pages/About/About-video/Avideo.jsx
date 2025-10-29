import React from 'react'
import './Avideo.css'
import { img } from '../../../img/img';


const Avideo = () => {
  return (
    <div id="about-app" className="section-p1">
      <h1>
        Download Our <a href="#">App</a>
      </h1>
      <div className="video">
        <video autoPlay muted loop src={img.mp4}></video>
      </div>
    </div>
  );
};

export default Avideo;

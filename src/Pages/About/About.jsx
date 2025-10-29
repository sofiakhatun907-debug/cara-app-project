import React from 'react'
import Newsletter from '../../components/Newsletter/Newsletter'
import Footer from '../../components/Footer/Footer'
import Feature from '../../components/Feature/Feature'
import Aimg from './About-img/Aimg'
import Avideo from './About-video/Avideo'
import Aheader from '../../components/Header/About-header/Aheader'

const About = () => {
  return (
    <div>
      <Aheader/>
        <Aimg/>
        <Avideo/>
        <Feature/>
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default About

import React from 'react'
import Hero from '../../components/Hero/Hero'
import Banner from '../../components/Banner/Banner'
import Banner3 from '../../components/Banner3/Banner3'
import Feature from '../../components/Feature/Feature'
import Footer from '../../components/Footer/Footer'
import Newsletter from '../../components/Newsletter/Newsletter'
import Sm_banner from '../../components/Sm-banner/Sm_banner'
import Navbar from '../../components/Navbar/Navbar'
import Product1 from '../../components/Product/Product1'
import Product2 from '../../components/Product/Product2'

const Home = () => {
  return (
    <div>
     
      <Hero/>
      <Feature/>
      <Product1/>
      <Product2/>
      <Banner/>
      <Banner3/>
      <Sm_banner/>
      <Newsletter/>
      <Footer/>

    </div>
  )
}

export default Home

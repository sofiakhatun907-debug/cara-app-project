import React from 'react'

import Footer from '../../components/Footer/Footer'
import Newsletter from '../../components/Newsletter/Newsletter'
import Page from './Page/Page'
import Product1 from '../../components/Product/Product1'
import Pagination from './Pagination/Pagination'


const Shop = () => {
  return (
    <div>
      
      <Page/>
      <Product1/>
      <Pagination/>
 
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default Shop


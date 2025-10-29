import React from 'react'
import Pagination from '../Shop/Pagination/Pagination'
import Newsletter from '../../components/Newsletter/Newsletter'
import Footer from '../../components/Footer/Footer'
import Bdata from './Blog-data/Bdata'
import Bheader from '../../components/Header/Blog-header/Bheader'

const Blog = () => {
  return (
    <div>
       <Bheader/>
      <Bdata/>
      <Pagination/>
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default Blog


import React from 'react'
import Footer from '../../components/Footer/Footer'
import Ctable from './Cart-table/Ctable'
import Cadd from './Cart-add/Cadd'
import Cheader from '../../components/Header/Cart-header/Cheader'

const Cart = () => {
  return (
    <div>
        <Cheader/>
        <Ctable/>
        <Cadd/>
      <Footer/>
    </div>
  )
}

export default Cart

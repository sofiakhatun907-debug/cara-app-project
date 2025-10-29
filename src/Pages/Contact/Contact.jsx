
import React from 'react'
import Newsletter from '../../components/Newsletter/Newsletter'
import Footer from '../../components/Footer/Footer'
import Cdeatails from './Contact-details/Cdeatails'
import Fdetails from './Contact-details/Form/Fdetails'
import Coheader from '../../components/Header/Contact-header/Coheader'

const Contact = () => {
  return (
    <div>
      <Coheader/>
        <Cdeatails/>
        <Fdetails/>
      |<Newsletter/>
      <Footer/>
    </div>
  )
}

export default Contact

import React from 'react'

import { Route, Routes} from 'react-router-dom'

import Navbar from './components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import Shop from './Pages/Shop/shop'
import Blog from './Pages/Blog/Blog'
import Sproduct from './Pages/Shop/Sproduct/Sproduct'
import About from './Pages/About/About'
import Contact from './Pages/Contact/Contact'
import Cart from './Pages/Cart/Cart'


const App = () => {
  return (
    <div className='app'>
          <Navbar/>
        <Routes>
     
         <Route path='/' element={<Home/>}/>
         <Route path='/shop' element={<Shop/>}/>
          <Route path='/blog' element={<Blog/>}/>
          <Route path='/sproduct' element={<Sproduct/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/cart' element={<Cart/>}/>
         
        </Routes>
      
    </div>
  )
}

export default App



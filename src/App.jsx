import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Products from './Components/Products'
import Arivals from './Components/Arivals'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div> 
      <Navbar/>
      <Home/>
      <Products/>
      <Arivals/>
      <Footer/>
    </div>
  )
}

export default App
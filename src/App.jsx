import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Products from './Components/Products'
import Arivals from './Components/Arivals'
import Footer from './Components/Footer'
import Sales from './Components/Sales'
import Category from './Components/Category'
import Explore from './Components/Explore'
import Featured from './Components/Featured'

const App = () => {
  return (
    <div> 
      <Navbar/>
      <Home/>
      <Sales/>
    <Category/>
      <Products/>
      <Explore/>
      <Featured/>
      <Arivals/>
      <Footer/>
    </div>
  )
}

export default App
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Login from './components/login'
import Register from './components/Register'
import Products from './components/Products'
import ProductForm from './components/ProductForm'

const App = () => {
  return (
    <nav>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<Products/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/ProductForm' element={<ProductForm/>}/>
      </Routes>
    {/* <Footer/> */}
    </nav>

  )
}

export default App
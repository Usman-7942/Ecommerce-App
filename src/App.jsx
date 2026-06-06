import React from 'react'
import { Routes, Route} from "react-router-dom"
import Product from './assets/Pages/Product/Product'
import Categoriespage from './assets/Pages/Categoriespage/Categoriespage'
import Offers from './assets/Pages/Offers/Offers'
import Login from './assets/Pages/Login/Login'
import Signup from './assets/Pages/Signup/Signup'
import ProtectedRoute from './assets/Pages/ProtectedRoute/ProtectedRoute'
import Homepage from './assets/Pages/Homepage/Homepage'
import Search from './assets/Pages/Search/Search'
import Wishlist from './assets/Pages/Wishlist/Wishlist'
import Cart from './assets/Pages/Cart/Cart'
import './App.css'


function App() {

  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><Homepage/></ProtectedRoute>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/categoriespage" element={<Categoriespage/>}/>
      <Route path="/offers" element={<Offers/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/search" element={<Search/>}/>
      <Route path="/wishlist" element={<Wishlist/>}/>
      <Route path="/cart" element={<Cart/>}/>
    </Routes>
  )
}

export default App

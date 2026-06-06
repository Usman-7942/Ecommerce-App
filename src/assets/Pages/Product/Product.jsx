import React from 'react'
import Navbar from "../../Components/Navbar/Navbar"
import Footer from "../../Components/Footer/Footer"
import styles from "./Product.module.css"
import ProductCards from '../../Components/ProductCards/ProductCards'
const Menu = () => {
  return (
    <div>
      <Navbar/>
      <ProductCards/>
      <Footer/>
    </div>
  )
}

export default Menu

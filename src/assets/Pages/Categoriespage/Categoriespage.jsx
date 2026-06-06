import React from 'react'
import styles from "./Categoriespage.module.css"
import Navbar from '../../Components/Navbar/Navbar'
import Categories from '../../Components/Categories/Categories'
import Footer from '../../Components/Footer/Footer'
const Categoriespage = () => {
  return (
    <div>
      <Navbar/>
      <Categories/>
      <Footer/>
    </div>
  )
}

export default Categoriespage

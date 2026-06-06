import React from 'react'
import styles from "./Offers.module.css"
import Navbar from '../../Components/Navbar/Navbar'
import Banner from '../../Components/Banner/Banner'
import Popular from '../../Components/Popular/Popular'
import Footer from "../../Components/Footer/Footer"

const Offers = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <Popular/>
      <Footer/>
    </div>
  )
}

export default Offers

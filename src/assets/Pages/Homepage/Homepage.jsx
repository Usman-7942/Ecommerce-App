import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import HeroSection from '../../Components/HeroSection/HeroSection'
import ProductCards from '../../Components/ProductCards/ProductCards'
import Categories from '../../Components/Categories/Categories'
import Banner from '../../Components/Banner/Banner'
import Popular from '../../Components/Popular/Popular'
import Email from '../../Components/Email/Email'
import Footer from '../../Components/Footer/Footer'

const Homepage = () => {
  return (
    <div>
       <Navbar/>
      <HeroSection/>
      <ProductCards/>
      <Categories/>
      <Banner/>
      <Popular/>
      <Email/>
      <Footer/>
    </div>
  )
}

export default Homepage

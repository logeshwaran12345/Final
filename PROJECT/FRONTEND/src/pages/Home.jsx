import React from 'react'
import Footer from '../components/common_components/Footer'

import Navbar from '../components/common_components/Navbar'
import HomeCarousel from '../components/home_page_components/HomeCarousel'

const Home = () => {
  return (
    <>
        <Navbar />
        <HomeCarousel />
        <Footer />
        
    </>
  )
}

export default Home
import React from 'react'
import Navbar from '../components/common_components/Navbar'
import FAQAccordianPage from '../components/FAQPageComponents/FAQAccordianPage'
import MainFAQPage from '../components/FAQPageComponents/MainFAQPage'
import Footer from '../components/common_components/Footer'



const FAQPage = () => {
    return (
      <>
      
      <Navbar/>
      <MainFAQPage/>  
     <FAQAccordianPage/> 
      <Footer/>
      
      </>
    )
}

export default FAQPage
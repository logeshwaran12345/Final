import React from 'react'
import Footer from '../components/common_components/Footer'

import Navbar from '../components/common_components/Navbar'
import FormPages from '../components/ContactPageComponents/FormPage'
import IconPages from '../components/ContactPageComponents/IconPage'
import MainPages from '../components/ContactPageComponents/MainContent'


const Contact = () => {
  return (
    <>
        <Navbar />
        <MainPages />
        <IconPages />
        <FormPages />
        <Footer />
        
        
        
    </>
  )
}

export default Contact
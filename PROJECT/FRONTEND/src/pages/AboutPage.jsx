import React from 'react';
import Navbar from '../components/common_components/Navbar';
import MainPage from '../components/AboutPageComponents/MainPage';
import Footer from '../components/common_components/Footer';


const AboutPage = () => {
  return (
    <>
      <Navbar />

     

      {/* About main description */}
      <MainPage />
      <Footer />
    </>
  );
};

export default AboutPage;

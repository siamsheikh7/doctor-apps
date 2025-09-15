import React from 'react'
import Hero from '../Components/HomePage/Hero';
import ServiceHomePage from '../Components/HomePage/ServiceHomePage';
import AboutHomePage from '../Components/HomePage/AboutHomePage';
import DoctorList from '../Components/HomePage/DoctorList';

const Home = () => {
  return (
    <>
    <Hero/>
    <AboutHomePage/>
    <ServiceHomePage/>
    <DoctorList/>

    
        
    </>
  )
}

export default Home;
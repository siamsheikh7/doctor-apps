import React from 'react'
import Hero from '../Components/HomePage/Hero';
import ServiceHomePage from '../Components/HomePage/ServiceHomePage';
import AboutHomePage from '../Components/HomePage/AboutHomePage';
import DoctorList from '../Components/HomePage/DoctorList';
import Newsletter from '../Components/HomePage/NewsLetters';
import AppointmentBooking from '../Components/HomePage/Appointment';
import Testimonials from '../Components/HomePage/Testimonials';
import CallToAction from '../Components/HomePage/cta';
import FAQSection from '../Components/HomePage/Faq';

const Home = () => {
  return (
    <>
    <Hero/>
    <AboutHomePage/>
    <ServiceHomePage/>
    <Newsletter/>
    <DoctorList/>
    <AppointmentBooking/>
    <Testimonials/>
    <CallToAction/>
    <FAQSection/>


    
        
    </>
  )
}

export default Home;
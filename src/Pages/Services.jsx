import React from 'react';
import Hero from '../Components/ServicePage/ServicesHeroy';
import ServicesOverview from '../Components/ServicePage/ServicesOverview';
import DoctorAvailability from '../Components/ServicePage/DoctorAvailability';
import AppointmentSection from '../Components/ServicePage/AppointmentSection';
import NewsLetters from '../Components/HomePage/NewsLetters';
import ServicesPageBlog from '../Components/ServicePage/ServicesPageBlog';

const Services = () => {
  return (
    <>
    <Hero/>
    <ServicesOverview/>
    <AppointmentSection/>
    <NewsLetters/>
    <ServicesPageBlog/>
    

    

    </>
  )
}

export default Services
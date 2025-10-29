import React from 'react';
import Home from './Pages/Home';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import ScrollToTop from './Components/ScrollToTop/ScrollToTop';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Services from './Pages/Services';
import About from './Pages/About';
import Contact from './Pages/Contact';
import DoctorAppointment from './Components/Doctorview/doctorAppointment';
import StaffProfile from './Components/StaffProfile/StaffProfile';
import StaffAppointments from './Components/StaffProfile/StaffAppointments';
import StaffPatients from './Components/StaffProfile/StaffPatients';
import StaffMessage from './Components/StaffProfile/StaffMessage';
import StaffSetting from './Components/StaffProfile/StaffSetting';
import Profile from './Components/CliantProfile/Profile';
import HealthRecords from './Components/CliantProfile/HealthRecord';
import MyAppointments from './Components/CliantProfile/MyAppointment';
import FavoriteDoctors from './Components/CliantProfile/FavoriteDoctors';
import Notification from './Components/CliantProfile/Notifications';
import Settings from './Components/CliantProfile/Settings';
import ScrollTotop from './Components/ScrollToTop';

const App = () => {
  return (
    <>
    <BrowserRouter>
    <ScrollTotop />
    <Navbar/>
    <Routes>
    <Route path='/' element={<Home/>} />
    <Route path="/doctor-appointment/:id" element={<DoctorAppointment />} />
    <Route path='/services' element={<Services/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/contact' element={<Contact/>} />
    <Route path="/staff-profile" element={<StaffProfile/>} />
    <Route path="/appointments" element={<StaffAppointments/>} />
    <Route path="/patient-records" element={<StaffPatients/>} />
    <Route path="/message" element={<StaffMessage/>} />
    <Route path="/staff-settings" element={<StaffSetting/>} />
    <Route path="/profile" element={<Profile/>} />
    <Route path="/health-records" element={<HealthRecords/>} />
    <Route path="/my-appointments" element={<MyAppointments/>} />
    <Route path="/favorite-doctors" element={<FavoriteDoctors/>} />
    <Route path="/notifications" element={<Notification/>} />
    <Route path="/settings" element={<Settings/>} />
    </Routes>
    <Footer/>
    <ScrollToTop/>    
    </BrowserRouter>
    </>
  )
}

export default App;
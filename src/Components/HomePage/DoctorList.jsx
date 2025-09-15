// DoctorList.jsx
import React, { useState, useEffect } from "react";
import DoctorCard from "../DoctorCard";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        // Using mock API
        const response = await fetch("https://odphp.health.gov/myhealthfinder/api/v4/itemlist.json?Type=topic");
        const data = await response.json();
        setDoctors(data.doctors);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching doctor data:", error);
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading doctors...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {doctors.map((doc) => (
        <DoctorCard key={doc.id} doctor={doc} />
      ))}
    </div>
  );
};

export default DoctorList;

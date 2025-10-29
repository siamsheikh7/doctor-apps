import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doctorsData } from "../../assets/doctors";
import { FaCalendarAlt, FaClock, FaUserMd, FaCheckCircle } from "react-icons/fa";

const DoctorAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find doctor by ID
  const doctor = doctorsData.find((doc) => doc.id === parseInt(id));

  // Mock data (replace with API later)
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [liveStatus, setLiveStatus] = useState("On Time");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching real-time slots
    setTimeout(() => {
      setAvailableSlots([
        { time: "09:00 AM", price: 50 },
        { time: "10:30 AM", price: 60 },
        { time: "12:00 PM", price: 70 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (!doctor) {
    return <p className="text-center text-red-500">Doctor not found.</p>;
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      {/* Doctor Profile */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row gap-6">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-40 h-40 object-cover rounded-xl"
        />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{doctor.name}</h2>
          <p className="text-blue-600">{doctor.specialty}</p>
          <p className="text-sm text-gray-600 mt-2">Experience: {doctor.experience} years</p>
          <p className="text-sm text-gray-600">Live Status: <span className="font-semibold">{liveStatus}</span></p>
        </div>
      </div>

      {/* Availability */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <FaCalendarAlt /> Select Appointment Slot
        </h3>

        {loading ? (
          <p className="text-gray-500">Checking real-time availability...</p>
        ) : availableSlots.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {availableSlots.map((slot, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSlot(slot)}
                className={`p-4 rounded-xl border text-center hover:shadow-md transition 
                ${selectedSlot?.time === slot.time ? "bg-blue-600 text-white" : "bg-white"}`}
              >
                <FaClock className="mx-auto mb-1" />
                {slot.time} <br />
                <span className="text-sm">Fee: ${slot.price}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-red-500">No slots available. <button className="underline text-blue-600">Join Waitlist</button></p>
        )}
      </div>

      {/* Confirm Button */}
      {selectedSlot && (
        <div className="mt-6">
          <button
            onClick={() => alert(`Confirmed ${selectedSlot.time} with ${doctor.name}`)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <FaCheckCircle /> Confirm Appointment
          </button>
        </div>
      )}

      {/* Smart Suggestions */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-700">Other Available Doctors</h3>
        <p className="text-gray-500 text-sm">If this slot doesn’t work, we suggest similar doctors with earlier times.</p>
        {/* Show similar doctor cards (reuse same design but horizontal scroll) */}
      </div>
    </section>
  );
};

export default DoctorAppointment;

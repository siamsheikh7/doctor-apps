import React from 'react';

const DoctorCard = ({ doctor }) => {
  const { profile, practices } = doctor;

  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-2xl transition">
      <img
        src={profile.image_url || 'https://via.placeholder.com/150'}
        alt={profile.first_name}
        className="w-full h-48 object-cover rounded-t-2xl"
      />
      <div className="mt-4 text-center">
        <h3 className="text-xl font-semibold text-gray-900">
          {profile.first_name} {profile.last_name}
        </h3>
        <p className="text-blue-600 font-medium">{profile.title}</p>
        {practices && practices[0] && (
          <p className="text-gray-600 text-sm mt-1">{practices[0].name}</p>
        )}
        <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorCard;

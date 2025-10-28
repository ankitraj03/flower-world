import React from 'react';

function EventCard({ name, price, image }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-center p-6">
      <img
        src={image}
        alt={name}
        className="w-full h-64 object-contain mb-4"
      />
      <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
      <p className="text-gray-600 mt-1">{price}</p>
    </div>
  );
}

export default EventCard;

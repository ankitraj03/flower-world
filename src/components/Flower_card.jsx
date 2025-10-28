import React from 'react';
import wed from '../images/Wedding';
import bday from '../images/Bday';
import corp from '../images/Corp';

function Flower_card() {
  return (
    <div className="flex flex-col md:flex-row gap-5 m-3">
      {/* Wedding Card */}
      <div className="relative flex-1 overflow-hidden rounded-xl group">
        <img
          src={wed.wed4}
          alt="Wedding Event"
          className="w-full h-full object-cover  transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="absolute inset-0 flex flex-col items-end justify-end text-white p-4">
          <h3 className="text-base md:text-lg font-semibold">Event</h3>
          <h1 className="text-2xl md:text-4xl font-bold">WEDDING</h1>
          <h2 className="text-xs md:text-sm mt-2 underline cursor-pointer hover:text-pink-400 transition">
            View
          </h2>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-xl group">
        <img
          src={bday.bday1}
          alt="Birthday Event"
          className="w-full h-full object-cover  transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="absolute inset-0 flex flex-col items-end justify-end text-white p-4">
          <h3 className="text-base md:text-lg font-semibold">Event</h3>
          <h1 className="text-2xl md:text-4xl font-bold">BIRTHDAY</h1>
          <h2 className="text-xs md:text-sm mt-2 underline cursor-pointer hover:text-pink-400 transition">
            View
          </h2>
        </div>
      </div>

      {/* Corporate Card */}
      <div className="relative flex-1 overflow-hidden rounded-xl group">
        <img
          src={corp.corp1}
          alt="Corporate Event"
          className="w-full h-full object-cover  transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="absolute inset-0 flex flex-col items-end justify-end text-white p-4">
          <h3 className="text-base md:text-lg font-semibold">Event</h3>
          <h1 className="text-2xl md:text-4xl font-bold">CORPORATE</h1>
          <h2 className="text-xs md:text-sm mt-2 underline cursor-pointer hover:text-pink-400 transition">
            View
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Flower_card;

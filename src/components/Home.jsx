import React, { useState } from 'react';
import Navbar from './Navbar';
import flowers from '../images/Flowers';
import Flower_card from './Flower_card';
import EventCard from './event_card';
import Footer from './Footer';

function Home() {
  const [activeCategory, setActiveCategory] = useState('Colorful Meadows');

  const categories = [
    'Best Seller',
    'Autumn Blooms',
    'Top Rating',
    'Colorful Meadows',
    'Blossoms of Joy',
  ];

  const flowerData = [
    { name: 'Rose Garden', price: '$50.00', image: flowers.rose },
    { name: 'Lovely Lily', price: '$70.00', image: flowers.lily },
    { name: 'Lotus Bloom', price: '$60.00', image: flowers.lotus },
    { name: 'Jasmine Joy', price: '$55.00', image: flowers.jasmine },
    { name: 'Tulip Treat', price: '$65.00', image: flowers.tulip },
    { name: 'Daisy Delight', price: '$45.00', image: flowers.daisy },
  ];

  return (
    <div className="relative">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="relative">
        <img
          src={flowers.bg}
          alt="no image"
          className="w-full object-cover h-[80vh] md:h-[100vh]"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Flowers That Make Moments Magical.
          </h1>
          <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-6 sm:py-3 sm:px-8 rounded-lg transition duration-300 text-sm sm:text-base">
            Shop Now
          </button>
        </div>
      </div>

      {/* Flower Feature Section */}
      <div className="mt-10 sm:mt-16">
        <Flower_card />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-14 text-base sm:text-lg font-medium px-4 text-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative pb-2 transition-all duration-300 ${
              activeCategory === category
                ? 'text-black font-semibold'
                : 'text-gray-600 hover:text-black'
            }`}
          >
            {category}
            {activeCategory === category && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-pink-500 rounded-full"></span>
            )}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="my-16 px-4 sm:px-8 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
        {flowerData.map((item, index) => (
          <EventCard
            key={index}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
      <Footer/>
    </div>
  );
}

export default Home;

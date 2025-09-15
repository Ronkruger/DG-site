// src/components/TourPackageCard.tsx
import React from 'react';

interface TourPackageCardProps {
  imageSrc: string;
  routeName: string;
  description: string;
}

const TourPackageCard: React.FC<TourPackageCardProps> = ({ imageSrc, routeName, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
      {/* Image with Overlay */}
      <div className="relative w-full h-64 overflow-hidden">
        <img src={imageSrc} alt={`${routeName} tour`} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
          <p className="text-sm tracking-widest font-light mb-2">DISCOVER YOUR JOURNEY</p>
          <h3 className="text-3xl md:text-4xl font-extrabold">{routeName} Tour</h3>
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h4 className="text-xl font-bold mb-2">{routeName}</h4>
          <p className="text-gray-600 text-sm mb-4">{description}</p>
        </div>
        <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition duration-300">
          BOOK NOW
        </button>
      </div>
    </div>
  );
};

export default TourPackageCard;
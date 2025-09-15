/* eslint-disable no-irregular-whitespace */
import React from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';

interface Tour {
 
  id: number;
 
  name: string;
  image: string;
  description: string;
  price: number;
  duration: number;
  category: string;
  routeName: string;
}

interface TourListProps {
  tours: Tour[];
  onTourClick: (tour: Tour) => void;
}

const usdToPhp = (priceUsd: number): number => {
  const rate = 55; // Placeholder conversion rate: 1 USD = 55 PHP
  return priceUsd * rate;
};

const TourList: React.FC<TourListProps> = ({ tours, onTourClick }) => {
  return (
    <div className="flex flex-col gap-6">
      {tours.length > 0 ? (
        tours.map((tour) => (
          <div
            key={tour.id}
            className="relative rounded-2xl shadow-lg overflow-hidden h-72 md:h-80 group hover:shadow-2xl transition-transform duration-500 ease-in-out transform hover:-translate-y-1 cursor-pointer"
            onClick={() => onTourClick(tour)}
          >
            {/* Background Image */}
            <img
              src={tour.image}
              alt={tour.name}
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-105"
              onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                e.currentTarget.src = `https://placehold.co/1000x800/FFA500/FFFFFF?text=${tour.name.replace(/ /g, '+')}`;
              }}
            />
            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent z-10"></div>
            
            {/* Card Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-20 flex flex-col justify-between h-full">
              {/* Top content */}
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium uppercase tracking-wider text-gray-800 bg-white/70 backdrop-blur-sm px-3 py-1 rounded-full">
                  {tour.category}
                </span>
                <button aria-label="Add to favorites" className="text-white hover:text-red-400 transition-colors">
                  <HeartIcon className="h-6 w-6 stroke-2" />
                </button>
              </div>

              {/* Bottom content */}
              <div className="mt-auto">
                <h3 className="text-2xl font-bold tracking-tight mb-2">
                  {tour.name}
                </h3>
                <p className="text-sm font-light text-gray-300 line-clamp-2 mb-4">
                  {tour.description}
                </p>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-lg font-bold">
                      ₱{usdToPhp(tour.price).toFixed(2)}
                    </span>
                    <span className="text-sm font-light text-gray-300 ml-1">
                      /person
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onTourClick(tour);
                    }}
                    className="px-6 py-2 bg-white text-gray-800 font-semibold rounded-full shadow-md hover:bg-gray-200 transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full text-center py-16">
          <p className="text-lg text-gray-600">No tours found. Please adjust your filters.</p>
        </div>
      )}
    </div>
  );
};

export default TourList;

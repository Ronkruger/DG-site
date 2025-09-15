 
import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import Calendar from './Calendar';

interface Tour {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
  duration: number;
  category: string;
}

interface TourModalProps {
  tour: Tour;
  onClose: () => void;
}

const TourModal: React.FC<TourModalProps> = ({ tour, onClose }) => {
  return (
    <div className="fixed inset-0 z-[9999] overflow-y-auto">
      {/* Modal Overlay (semi-transparent black) */}
      <div 
        className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
        onClick={onClose}
      ></div>
      
      {/* Modal Content (white) */}
      <div className="flex items-center justify-center min-h-screen px-4 py-8 text-center sm:block">
        <div className="inline-block w-full max-w-4xl overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-3xl relative z-10">
          <div className="relative">
            <button
              type="button"
              className="absolute top-4 right-4 z-10 p-2 text-white bg-black rounded-full bg-opacity-50 hover:bg-opacity-75 transition-colors"
              onClick={onClose}
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
            <img
              src={tour.image}
              alt={tour.name}
              className="object-cover w-full h-72 rounded-t-3xl"
              onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                e.currentTarget.src = `https://placehold.co/800x600/FFA500/FFFFFF?text=${tour.name.replace(/ /g, '+')}`;
              }}
            />
          </div>
          
          <div className="p-8">
            <h3 className="text-3xl font-bold leading-6 text-gray-900">
              {tour.name}
            </h3>
            <div className="mt-2 text-sm text-gray-500">
              <p>{tour.category} - {tour.duration} days</p>
            </div>
            <div className="mt-4">
              <p className="text-gray-700">{tour.description}</p>
            </div>
            <div className="mt-6 flex justify-between items-center">
              <span className="text-3xl font-extrabold text-indigo-600">
                ${tour.price}
              </span>
              <button
                type="button"
                className="inline-flex justify-center px-6 py-3 text-base font-medium text-white transition-colors bg-indigo-600 border border-transparent rounded-full shadow-sm hover:bg-indigo-700"
              >
                Book This Tour
              </button>
              {/* This Calendar component is now correctly placed and receives a valid Date object */}
              <Calendar
                currentDate={new Date()}
                onDateChange={(_newDate: Date) => {
                  // Logic to handle date change
                  console.log('Date changed to:', _newDate);
                }}
                onClose={() => {
                  // Logic for closing the calendar, if needed
                  console.log('Calendar closed');
                }}
              />
            </div>
          </div>
        </div>   
      </div>
    </div>
  );
};

export default TourModal;
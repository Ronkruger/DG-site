// src/components/SearchBar.tsx
import React, { useState } from 'react';

const SearchBar: React.FC = () => {
  const [destination, setDestination] = useState<string>('');
  const [dates, setDates] = useState<string>('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', { destination, dates });
    // In a real app, you would handle the search logic here.
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl -mt-20 z-20 relative max-w-4xl mx-auto">
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <div className="flex-1">
          <label htmlFor="destination" className="sr-only">Destination</label>
          <input
            type="text"
            id="destination"
            placeholder="Where do you want to go?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <label htmlFor="dates" className="sr-only">Travel Dates</label>
          <input
            type="text" // Use a date picker in a real app
            id="dates"
            placeholder="Check-in - Check-out"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={dates}
            onChange={(e) => setDates(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
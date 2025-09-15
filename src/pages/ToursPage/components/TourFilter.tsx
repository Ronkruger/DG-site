import React, { useState } from 'react';

interface TourFilterProps {
  onFilterChange: (filters: { searchTerm: string; category: string | null }) => void;
  onSortChange: (sortBy: string) => void;
  categories: string[];
}

const TourFilter: React.FC<TourFilterProps> = ({ onFilterChange, onSortChange, categories }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>('price-asc');

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);
    onFilterChange({ searchTerm: term, category: activeCategory });
  };

  const handleCategoryClick = (category: string | null) => {
    const newCategory = activeCategory === category ? null : category;
    setActiveCategory(newCategory);
    onFilterChange({ searchTerm, category: newCategory });
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const sortValue = event.target.value;
    setSortBy(sortValue);
    onSortChange(sortValue);
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Filter & Sort</h2>
      
      {/* Search Input */}
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">Search Tours</label>
        <input
          type="text"
          id="search"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="e.g., Adventure, Paris..."
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 ease-in-out"
        />
      </div>

      {/* Categories Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition duration-300 ease-in-out
                ${activeCategory === category
                  ? 'bg-gray-800 text-white shadow-md'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Sort By Dropdown */}
      <div>
        <label htmlFor="sort-by" className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
        <select
          id="sort-by"
          value={sortBy}
          onChange={handleSortChange}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 ease-in-out"
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="duration-asc">Duration: Short to Long</option>
          <option value="duration-desc">Duration: Long to Short</option>
        </select>
      </div>
    </div>
  );
};

export default TourFilter;

import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import TourFilter from './components/TourFilter';
import TourList from './components/TourList';
import TourModal from './components/TourModal'; // Import the new modal component

// Define the data structures for tours and filters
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

const ALL_TOURS: Tour[] = [
  // ... (ALL_TOURS data remains the same)
  {
    id: 1,
    name: "ROUTE L",
    image: "/ROUTE L.png",
    description: "MANILA - CROATIA - BOSNIA-HERZEGOVINA - HUNGARY.",
    price: 1200,
    duration: 7,
    category: "City Break",
    routeName: 'ROUTE L',
  },
  {
    id: 2,
    name: "ROUTE U",
    image: "h/ROUTE U.png",
    description: "A heady mix of haunting ruins; awe-inspiring art and vibrant street life, Italy’s hot-blooded capital is one of the world",
    price: 3500,
    duration: 14,
    category: "Adventure",
    routeName: 'ROUTE U',
  },
  {
    id: 3,
    name: "ROUTE K",
    image: "/ROUTE K.png",
    description: "Prague is the equal of Paris in terms of beauty. Its history goes back a millennium. And the beer? The best in Europe. Prague is the perfect city for a weekend break or longer trip.",
    price: 1800,
    duration: 10,
    category: "Beach",
    routeName: 'ROUTE K',
  },


];

// Main ToursPage Component
const ToursPage: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>(ALL_TOURS);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>('price-asc');
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null); // New state for modal
  
  const categories = ALL_TOURS.length > 0 ? Array.from(new Set(ALL_TOURS.map(tour => tour.category))).sort() : [];

  useEffect(() => {
    const newFilteredTours = filterAndSortTours(ALL_TOURS, searchTerm, selectedCategory, sortBy);
    setTours(newFilteredTours);
  }, [searchTerm, selectedCategory, sortBy]);

  const handleFilterChange = (filters: { searchTerm: string; category: string | null }) => {
    setSearchTerm(filters.searchTerm);
    setSelectedCategory(filters.category);
  };

  const handleSortChange = (sortBy: string) => {
    setSortBy(sortBy);
  };

  const handleTourClick = (tour: Tour) => {
    setSelectedTour(tour); // Set the selected tour to open the modal
  };

  const handleCloseModal = () => {
    setSelectedTour(null); // Clear the selected tour to close the modal
  };

  const filterAndSortTours = (tours: Tour[], searchTerm: string, category: string | null, sortBy: string): Tour[] => {
    let filteredTours = [...tours];
    if (category) {
      filteredTours = filteredTours.filter(tour => tour.category === category);
    }
    if (searchTerm) {
      filteredTours = filteredTours.filter(tour =>
        tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tour.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    switch (sortBy) {
      case 'price-asc':
        filteredTours.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredTours.sort((a, b) => b.price - a.price);
        break;
      case 'duration-asc':
        filteredTours.sort((a, b) => a.duration - b.duration);
        break;
      case 'duration-desc':
        filteredTours.sort((a, b) => b.duration - a.duration);
        break;
      default:
        break;
    }
    return filteredTours;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <div className="relative h-screen">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <Navbar />
        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 tracking-tight leading-tight">
            Discover Your Next Journey
          </h1>
          <p className="text-lg sm:text-xl font-light max-w-3xl">
            Explore our curated selection of tours and start planning the adventure of a lifetime.
          </p>
        </div>
      </div>
      
      <main className="flex-grow bg-gray-50 py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Sidebar for Filter & Sort */}
            <div className="lg:w-1/4">
              <TourFilter
                onFilterChange={handleFilterChange}
                onSortChange={handleSortChange}
                categories={categories}
              />
            </div>

            {/* Right Main Content for Tour List */}
            <div className="lg:w-3/4">
              <TourList 
                tours={tours} 
                onTourClick={handleTourClick} // Pass the new click handler
              />
            </div>
          </div>
        </div>
      </main>
      <Footer onLinkClick={function (): void {
        throw new Error('Function not implemented.');
      } } />
      
      {/* Conditionally render the modal */}
      {selectedTour && (
        <TourModal tour={selectedTour} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default ToursPage;
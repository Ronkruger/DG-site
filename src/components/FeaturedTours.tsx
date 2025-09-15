import React from 'react';
import TourPackageCard from './TourPackageCard';

const featuredToursData = [
  {
    imageSrc: '/ROUTE L.png', // Placeholder image
    routeName: 'ROUTE L',
    description: 'MANILA - CROATIA - BOSNIA-HERZEGOVINA - HUNGARY',
  },
  {
    imageSrc: '/ROUTE U.png', // Use a different image if you have one
    routeName: 'ROUTE U',
    description: 'A heady mix of haunting ruins; awe-inspiring art and vibrant street life, Italy’s hot-blooded capital is one of the world’s most romantic and charismatic cities.',
  },
  {
    imageSrc: '/ROUTE K.png',
    routeName: 'ROUTE K',
    description: 'Prague is the equal of Paris in terms of beauty. Its history goes back a millennium. And the beer? The best in Europe. Prague is the perfect city for a weekend break or longer trip.',
  },
];

const FeaturedTours: React.FC = () => {
  return (
    <section id="featured-tours" className="bg-gray-800 py-16 px-4 text-white">
      <div className="container mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-widest">
            FEATURED TOUR PACKAGES
          </h2>
          {/* <p className="text-yellow-400 font-semibold">(COMING SOON)</p> */}
        </div>

        {/* Tour Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredToursData.map((tour, index) => (
            <TourPackageCard
              key={index}
              imageSrc={tour.imageSrc}
              routeName={tour.routeName}
              description={tour.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;
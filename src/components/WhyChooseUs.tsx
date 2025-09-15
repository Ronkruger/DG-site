// src/components/WhyChooseUs.tsx
import React from 'react';

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="bg-white py-20 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose Us?</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We are committed to providing you with the best travel experience, tailored to your every need.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-amber-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c1.657 0 3 1.343 3 3s-1.343 3-3 3s-3-1.343-3-3s1.343-3 3-3z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 11a8 8 0 11-16 0 8 8 0 0116 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 009-9H3a9 9 0 009 9z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Expert Guides</h3>
            <p className="text-gray-600 text-sm text-center">Our knowledgeable guides ensure a rich and insightful journey.</p>
          </div>
          {/* Feature 2 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-amber-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Custom Itineraries</h3>
            <p className="text-gray-600 text-sm text-center">Tailor your trip to match your personal interests and style.</p>
          </div>
          {/* Feature 3 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-amber-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9v6m-4-6v6m-4-6v6m-4-6v6m-4-6v6" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">24/7 Support</h3>
            <p className="text-gray-600 text-sm text-center">We're here for you at every step of your journey, day or night.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
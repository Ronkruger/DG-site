// src/components/BackToTopButton.tsx

import React, { useState, useEffect } from 'react';

const BackToTopButton: React.FC = () => {
  // State to track if the button should be visible
  const [isVisible, setIsVisible] = useState(false);

  // Function to handle the smooth scroll to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Effect to add and remove the scroll event listener
  useEffect(() => {
    // Function to check scroll position and update state
    const toggleVisibility = () => {
      // The button is visible if the scroll position is more than 300 pixels from the top
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Add event listener when the component mounts
    window.addEventListener('scroll', toggleVisibility);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []); // The empty dependency array ensures this effect runs only once

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-3 rounded-full bg-gray-800 text-white shadow-lg transition-opacity duration-500 z-50 focus:outline-none focus:ring-2 focus:ring-gray-500 ${
        isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      aria-label="Back to top"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
};

export default BackToTopButton;
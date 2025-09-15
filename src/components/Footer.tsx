// src/components/Footer.tsx
import React from 'react';

// Define the props for the Footer component
interface FooterProps {
  onLinkClick: (type: 'privacy' | 'terms') => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4 md:px-10 lg:px-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Company Info and Socials */}
        <div className="flex flex-col space-y-4">
            <img src="./logo.jpg" alt="" width='50' height='50' />
          <h3 className="text-2xl font-bold">Discover Group</h3>
          <p className="text-gray-400 text-sm">
            We are dedicated to providing the best travel experiences, ensuring your journey is seamless and unforgettable from start to finish.
          </p>
          <div className="flex space-x-4">
            {/* Social Media Icons (reusing the same SVGs) */}
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.705.01 3.676.056 1.056.05 1.705.21 2.217.419.55.219.957.514 1.348.904.391.39.686.797.905 1.347.21.512.368 1.161.419 2.217.046.97.056 1.245.056 3.676v.315c0 2.43-.01 2.705-.056 3.676-.05 1.056-.21 1.705-.419 2.217-.219.55-.514.957-.904 1.348-.39.391-.797.686-1.347.905-.512.21-1.161.368-2.217.419-.97.046-1.245.056-3.676.056h.315ZM12 8.2c2.094 0 3.8 1.706 3.8 3.8s-1.706 3.8-3.8 3.8-3.8-1.706-3.8-3.8 1.706-3.8 3.8-3.8Zm0 1.2c1.43 0 2.6 1.17 2.6 2.6S13.43 14.6 12 14.6 9.4 13.43 9.4 12s1.17-2.6 2.6-2.6Zm5.77-5.06a.7.7 0 1 0 0 1.4.7.7 0 0 0 0-1.4Z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M16.99 0a1.693 1.693 0 0 1 1.21 2.923 8.38 8.38 0 0 0 2.722-1.282.68.68 0 0 1 .96.96 4.19 4.19 0 0 1-.986 2.485c.677-.076 1.332-.303 1.93-.655a.68.68 0 0 1 .93.987A10.745 10.745 0 0 1 21.6 8.37c0 5.8-4.7 10.5-10.5 10.5-2.074 0-4.008-.6-5.63-1.625a.68.68 0 0 1-.22-.953c.27-.37.76-.48 1.17-.26.83.43 1.73.66 2.67.66 2.375 0 4.54-1.55 5.25-3.87a.68.68 0 0 1 .6-.48.68.68 0 0 1 .68.68c0 1.38-.47 2.69-1.34 3.73-.24.3-.47.6-.74.88-.28.29-.56.57-.87.82.26.06.52.1.78.13a10.422 10.422 0 0 0 6.64-2.84c3.48-3.48 3.48-9.15 0-12.63-3.48-3.48-9.15-3.48-12.63 0a8.774 8.774 0 0 0-2.84 6.64c.03.26.08.52.13.78-.25-.3-.53-.58-.82-.87-.29-.28-.57-.56-.82-.87-.26-.35-.55-.68-.86-1-.07-.09-.15-.17-.23-.26a.68.68 0 0 1-.95-.23.68.68 0 0 1-.26-.95c.22-.3.49-.57.8-.82-.54-.26-1.07-.6-1.58-.99-.54-.42-1.03-.89-1.48-1.42-.5-.59-1.01-1.21-1.52-1.85a.68.68 0 0 1-.16-.94c.26-.3.62-.39.98-.24.51.2 1.05.35 1.59.45.6.1.95.2 1.23.36.48.27.97.54 1.45.81.48.27.96.53 1.44.8l.2.14a.68.68 0 0 1 .53.28.68.68 0 0 1 .15.54c-.06.26-.1.52-.15.78-.05.26-.1.52-.16.78-.05.26-.1.52-.16.78a.68.68 0 0 1-.9.41z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm4.5 13.5v-3c0-.828-.672-1.5-1.5-1.5h-6c-.828 0-1.5.672-1.5 1.5v3c0 .828.672 1.5 1.5 1.5h6c.828 0 1.5-.672 1.5-1.5zm-3.5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Explore Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-lg font-semibold text-gray-200">Explore</h4>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Home</a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Destinations</a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Packages</a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Gallery</a>
        </div>

        {/* Company Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-lg font-semibold text-gray-200">Company</h4>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">About Us</a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Contact</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onLinkClick('privacy'); }} className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onLinkClick('terms'); }} className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-lg font-semibold text-gray-200">Contact Us</h4>
          <p className="text-gray-400">
            <span className="font-semibold block">Email:</span> traveldesk@discovergrp.com
          </p>
          <p className="text-gray-400">
            <span className="font-semibold block">Phone:</span> +123 456 7890
          </p>
          <p className="text-gray-400">
            <span className="font-semibold block">Address:</span> 22F The Upper Class Tower • Quezon Avenue Sct Reyes Corner • QC 1103 • Philippines
          </p>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Discover Group. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
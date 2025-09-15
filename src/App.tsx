import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';

// Import all your components
import Navbar from './components/Navbar';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedTours from './components/FeaturedTours';
import ArticlesSection from './components/ArticlesSection';
import ArticlePage from './components/ArticlePage';
import Footer from './components/Footer';
import Modal from './components/Modal';
import PrivacyPolicyContent from './components/PrivacyPolicyContent';
import TermsOfServiceContent from './components/TermsOfServiceContent';
import BackToTopButton from './components/BackToTopButton';
import ToursPage from './pages/ToursPage'; // <-- Import the ToursPage component
import './index.css';

// Define the props type for the LandingPage component
interface LandingPageProps {
  handleLinkClick: (type: 'privacy' | 'terms') => void;
}

// A component that wraps the ArticlePage to access the router's state
const ArticlePageWrapper = () => {
  const location = useLocation();
  const article = location.state?.article;

  if (!article) {
    // If no article data is found, show a message. You could also redirect to the home page.
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-700">
        Article not found.
      </div>
    );
  }

  return <ArticlePage {...article} />;
};

// The main landing page component that combines all sections
const LandingPage: React.FC<LandingPageProps> = ({ handleLinkClick }) => {
  return (
    <div className="relative w-full overflow-x-hidden">
      {/* Hero Section Container */}
      <div className="relative w-full h-screen">
        {/* Background Image and Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('./hero.png')` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        {/* Navbar */}
        <Navbar />

        {/* Hero Content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-center text-white p-8 md:p-16 lg:p-24">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold max-w-2xl mb-6 leading-tight">
            Weaving Your Dreams into Unforgettable Adventures
          </h1>
          
          {/* Bottom Bar Section */}
          <div className="absolute bottom-10 left-10 right-10 flex flex-col md:flex-row justify-between items-start md:items-center">
            {/* Left Booking Info */}
            <div className="bg-white text-black py-2 px-6 rounded-full flex items-center space-x-2 mb-4 md:mb-0">
              {/* Change <a> tag to <Link> component */}
              <Link to="/tours">
                <span>Book Now</span>
              </Link>
              {/* Arrow Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </div>

            {/* Middle Text Content */}
            <p className="hidden lg:block text-white max-w-sm text-sm">
              Discover the captivating allure of Arctic wonders: from stunning landscapes to vibrant culture, on an unforgettable journey through the North.
            </p>

            {/* Right Explore More */}
            <div className="flex items-center space-x-2 text-white font-semibold">
              <span>Explore More</span>
              {/* Arrow Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Social Media Icons */}
        <div className="absolute top-1/2 right-6 transform -translate-y-1/2 z-10 flex flex-col space-y-4">
          <a href="#" className="text-white hover:text-gray-300 transition duration-300">
            {/* Instagram Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
              <path fillRule="evenodd" d="M12.315 2c2.43 0 2.705.01 3.676.056 1.056.05 1.705.21 2.217.419.55.219.957.514 1.348.904.391.39.686.797.905 1.347.21.512.368 1.161.419 2.217.046.97.056 1.245.056 3.676v.315c0 2.43-.01 2.705-.056 3.676-.05 1.056-.21 1.705-.419 2.217-.219.55-.514.957-.904 1.348-.39.391-.797.686-1.347.905-.512.21-1.161.368-2.217.419-.97.046-1.245.056-3.676.056h.315ZM12 8.2c2.094 0 3.8 1.706 3.8 3.8s-1.706 3.8-3.8 3.8-3.8-1.706-3.8-3.8 1.706-3.8 3.8-3.8Zm0 1.2c1.43 0 2.6 1.17 2.6 2.6S13.43 14.6 12 14.6 9.4 13.43 9.4 12s1.17-2.6 2.6-2.6Zm5.77-5.06a.7.7 0 1 0 0 1.4.7.7 0 0 0 0-1.4Z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition duration-300">
            {/* Twitter Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M16.99 0a1.693 1.693 0 0 1 1.21 2.923 8.38 8.38 0 0 0 2.722-1.282.68.68 0 0 1 .96.96 4.19 4.19 0 0 1-.986 2.485c.677-.076 1.332-.303 1.93-.655a.68.68 0 0 1 .93.987A10.745 10.745 0 0 1 21.6 8.37c0 5.8-4.7 10.5-10.5 10.5-2.074 0-4.008-.6-5.63-1.625a.68.68 0 0 1-.22-.953c.27-.37.76-.48 1.17-.26.83.43 1.73.66 2.67.66 2.375 0 4.54-1.55 5.25-3.87a.68.68 0 0 1 .6-.48.68.68 0 0 1 .68.68c0 1.38-.47 2.69-1.34 3.73-.24.3-.47.6-.74.88-.28.29-.56.57-.87.82.26.06.52.1.78.13a10.422 10.422 0 0 0 6.64-2.84c3.48-3.48 3.48-9.15 0-12.63-3.48-3.48-9.15-3.48-12.63 0a8.774 8.774 0 0 0-2.84 6.64c.03.26.08.52.13.78-.25-.3-.53-.58-.82-.87-.29-.28-.57-.56-.82-.87-.26-.35-.55-.68-.86-1-.07-.09-.15-.17-.23-.26a.68.68 0 0 1-.95-.23.68.68 0 0 1-.26-.95c.22-.3.49-.57.8-.82-.54-.26-1.07-.6-1.58-.99-.54-.42-1.03-.89-1.48-1.42-.5-.59-1.01-1.21-1.52-1.85a.68.68 0 0 1-.16-.94c.26-.3.62-.39.98-.24.51.2 1.05.35 1.59.45.6.1.95.2 1.23.36.48.27.97.54 1.45.81.48.27.96.53 1.44.8l.2.14a.68.68 0 0 1 .53.28.68.68 0 0 1 .15.54c-.06.26-.1.52-.15.78-.05.26-.1.52-.16.78-.05.26-.1.52-.16.78a.68.68 0 0 1-.9.41z" />
            </svg>
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition duration-300">
            {/* YouTube Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm4.5 13.5v-3c0-.828-.672-1.5-1.5-1.5h-6c-.828 0-1.5.672-1.5 1.5v3c0 .828.672 1.5 1.5 1.5h6c.828 0 1.5-.672 1.5-1.5zm-3.5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
            </svg>
          </a>
        </div>
      </div>
      
      {/* Main content sections below the hero */}
      <WhyChooseUs />
      <FeaturedTours />
      <ArticlesSection />
      
      {/* Footer Section */}
      <Footer onLinkClick={handleLinkClick} />

      {/* Back to top button */}
      <BackToTopButton />
    </div>
  );
};

// The main App component handles routing and the modal
const App: React.FC = () => {
  const [modalType, setModalType] = useState<'privacy' | 'terms' | null>(null);

  const handleLinkClick = (type: 'privacy' | 'terms') => {
    setModalType(type);
  };

  const handleCloseModal = () => {
    setModalType(null);
  };

  const modalTitle = modalType === 'privacy' ? 'Privacy Policy' : 'Terms of Service';
  const modalContent = modalType === 'privacy' ? <PrivacyPolicyContent /> : <TermsOfServiceContent />;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage handleLinkClick={handleLinkClick} />} />
        {/* Add the route for the ToursPage */}
        <Route path="/tours" element={<ToursPage />} />
        <Route path="/article/:id" element={<ArticlePageWrapper />} />
      </Routes>
      {modalType && (
        <Modal
          title={modalTitle}
          content={modalContent}
          onClose={handleCloseModal}
        />
      )}
    </Router>
  );
};

export default App;
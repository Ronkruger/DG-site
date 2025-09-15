import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ArticlePage: React.FC = () => {
  const location = useLocation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [article, setArticle] = useState<any>(null);

  useEffect(() => {
    if (location.state && location.state.article) {
      setArticle(location.state.article);
    }
  }, [location.state]);

  if (!article) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-700">Article not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header with Background Image */}
      <div className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: `url(${article.image})` }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
          <div className="flex items-center justify-center mb-4">
            <span className="bg-white text-gray-800 text-xs font-bold uppercase px-3 py-1 rounded-full shadow-lg">
              {article.category}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-gray-300">
            By <span className="font-semibold">{article.author}</span> | Published on {article.date}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:px-8 lg:py-16">
        <article className="max-w-4xl mx-auto">
          <div className="prose prose-lg text-gray-700">
            <p className="text-2xl font-serif leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:pr-2 first-letter:text-gray-900">
              {article.description}
              {article.description}
            </p>
            <p>
              This is a placeholder for the full article content. In a real-world application, you would fetch the complete article text based on the article ID.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <p>
              The vibrant culture of Southeast Asia is a mosaic of ancient traditions and modern influences. From the serene temples of Bali to the bustling streets of Hanoi, every corner tells a story. We invite you to lose yourself in the rich tapestry of flavors, sounds, and sights that make this region truly special. Our tour packages are designed to give you an authentic experience, connecting you with local communities and hidden wonders. You’ll not only see the famous landmarks but also discover the heart and soul of each destination.
            </p>
            <p>
              This journey began with a single step, a desire to explore beyond the familiar. The landscapes unfolded like a storybook, each chapter more captivating than the last. We navigated winding paths and climbed to breathtaking heights, finding not just new places, but a deeper connection to the world around us. The local culture welcomed us with open arms, sharing stories, traditions, and a warmth that transcended language barriers. It was a powerful reminder that the best parts of travel aren’t just the sights you see, but the people you meet. This experience has left an indelible mark on us, a treasure trove of memories to carry home.
            </p>
          </div>
        </article>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">&copy; 2023 Discover Group. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ArticlePage;
import React from 'react';
import { Link } from 'react-router-dom';

// Define the structure for an article object
interface Article {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  author: string;
  date: string;
}

// Dummy data for featured articles
const articles: Article[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'NATURE',
    title: 'Chasing the Northern Lights in Iceland',
    description: 'An unforgettable journey through the land of fire and ice to witness the spectacular Aurora Borealis.',
    author: 'David Green',
    date: 'Jun 05, 2023',
  },
  {
    id: 2,
     image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'TRAVEL',
    title: 'Travel well: 6 tips for a healthy gut and digestive health while on the road',
    description: 'Maintaining a healthy gut while traveling is crucial for an enjoyable journey. Here are some tips to help you stay on track.',
    author: 'Jane Doe',
    date: 'Dec 12, 2023',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'ADVENTURE',
    title: 'Solo female hikers who share the joys and challenges of adventuring alone',
    description: 'Explore the inspiring journeys of solo female hikers redefining adventure and independence.',
    author: 'Emily White',
    date: 'Oct 18, 2023',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'CULTURE',
    title: 'Discover the Hidden Gems of Southeast Asia',
    description: 'From serene temples to bustling street markets, explore a journey through the region’s mosaic of traditions and modern influences.',
    author: 'Jane Doe',
    date: 'Sep 15, 2023',
  },
  {
    id: 5,
     image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'SAILING',
    title: 'Sailing beyond borders with Eddie Zobel: an Atlantic ride to the Sahara',
    description: 'Join global nomad Eddie Zobel as he guides us on an unforgettable trip across the Atlantic to a stunning oasis at the Sahara’s edge!',
    author: 'Mark Johnson',
    date: 'Apr 22, 2023',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'LUXURY',
    title: 'Shop, look and take it all in: 7 of the most beautiful luxury boutiques in Asia',
    description: 'From Tokyo to Bangkok, these luxury boutiques redefine retail through striking design and architectural storytelling.',
    author: 'Sarah Chen',
    date: 'Mar 10, 2023',
  },
  {
    id: 7,
 image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'ADVENTURE',
    title: 'From Svalbard to the Canadian Arctic: 5 dreamy Arctic destinations to add to your bucket list',
    description: 'Discover the ultimate Arctic experiences, from glacier trekking to polar bear spotting and everything in between.',
    author: 'Alex Carter',
    date: 'Feb 28, 2023',
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'CITYSCAPE',
    title: 'Mandarin Oriental to open luxury hotel in Seoul in 2030',
    description: 'A new beacon of luxury is coming to the heart of Seoul, offering an unparalleled experience in hospitality and style.',
    author: 'Emily Parker',
    date: 'Jan 15, 2023',
  },
  {
    id: 9,
    image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'TECH',
    title: '9 travel safety apps for a secure and stress-free journey',
    description: 'Stay safe on the go with these essential apps that provide real-time updates, emergency contacts, and helpful tips.',
    author: 'Chris Evans',
    date: 'Dec 01, 2022',
  },
  {
    id: 10,
   image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'WILDLIFE',
    title: 'Explore the vast wilderness of Alaska and its unique wildlife',
    description: 'Experience a journey to Alaska and learn about its unique wildlife, from polar bears to eagles.',
    author: 'Lisa Ray',
    date: 'Nov 14, 2022',
  },
  {
    id: 11,
     image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQwNDV8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0c3xlbnwwfHx8fDE2OTU3NjgwMzV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    category: 'CITYSCAPE',
    title: 'Explore the vast wilderness of Alaska and its unique wildlife',
    description: 'Experience a journey to Alaska and learn about its unique wildlife, from polar bears to eagles.',
    author: 'Lisa Ray',
    date: 'Nov 14, 2022',
  },
];

const ArticlesSection: React.FC = () => {
  // Use a slice of the articles array to display the first 8 articles
  const featuredArticles = articles.slice(0, 8);

  return (
    
    <section className="bg-white py-16 px-6 md:px-8 lg:px-12" id="articles-section">
      <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-widest">
            FEATURED ARTICLES
          </h2>

        </div>
        <div className="flex items-center mb-8">
          <span className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
            Travel
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredArticles.map((article) => (
            <Link key={article.id} to={`/article/${article.id}`} state={{ article }} className="block overflow-hidden rounded-xl group bg-white">
              <div className="relative w-full h-40 md:h-48 lg:h-56">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/600x400';
                  }}
                />
              </div>
              <div className="pt-4 pb-2">
                <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition duration-300">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{article.description}</p>
              </div>
            </Link>
          ))}
        </div>
        {/* More Articles Button */}
        <div className="flex justify-center mt-12">
          <button className="bg-gray-800 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:bg-gray-900 transition duration-300 transform hover:scale-105 uppercase tracking-wider">
            More Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;

import React from 'react';
import { Leaf, Star, Heart } from 'lucide-react';

interface HeroProps {
  setActiveSection: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveSection }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-green-100"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 float-animation">
        <Leaf className="h-12 w-12 text-green-400 opacity-60" />
      </div>
      <div className="absolute top-40 right-20 float-animation" style={{ animationDelay: '1s' }}>
        <Star className="h-8 w-8 text-green-500 opacity-50" />
      </div>
      <div className="absolute bottom-32 left-20 float-animation" style={{ animationDelay: '2s' }}>
        <Heart className="h-10 w-10 text-green-300 opacity-70" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="matcha-text-gradient">THE GREEN RITUALS</span>
          <br />
          <span className="text-gray-700"></span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience the perfect harmony of traditional matcha and modern café culture. 
          Handcrafted drinks that awaken your senses.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setActiveSection('menu')}
            className="matcha-gradient text-white px-8 py-4 rounded-full text-lg font-semibold 
                     shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 
                     glow-animation"
          >
            Explore Menu
          </button>
          
          <button
            onClick={() => setActiveSection('order')}
            className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-semibold 
                     border-2 border-green-600 hover:bg-green-50 transform hover:scale-105 
                     transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Order Now
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-md mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">100%</div>
            <div className="text-sm text-gray-600">Organic</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">6</div>
            <div className="text-sm text-gray-600">Unique Flavors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">★ 4.9</div>
            <div className="text-sm text-gray-600">Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

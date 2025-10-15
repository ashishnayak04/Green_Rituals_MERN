
import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Menu from '../components/Menu';
import Order from '../components/Order';
import Contact from '../components/Contact';

const Index = () => {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero setActiveSection={setActiveSection} />;
      case 'menu':
        return <Menu setActiveSection={setActiveSection} />;
      case 'order':
        return <Order setActiveSection={setActiveSection} />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="pt-16">
        {renderSection()}
      </main>
      
      {/* Footer */}
      <footer className="bg-green-800 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Matcha Zen Café</h3>
              <p className="text-green-100">
                Bringing you the finest ceremonial grade matcha in a modern, peaceful environment.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button 
                  onClick={() => setActiveSection('home')}
                  className="block text-green-100 hover:text-white transition-colors"
                >
                  Home
                </button>
                <button 
                  onClick={() => setActiveSection('menu')}
                  className="block text-green-100 hover:text-white transition-colors"
                >
                  Menu
                </button>
                <button 
                  onClick={() => setActiveSection('order')}
                  className="block text-green-100 hover:text-white transition-colors"
                >
                  Order
                </button>
                <button 
                  onClick={() => setActiveSection('contact')}
                  className="block text-green-100 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="space-y-2 text-green-100">
                <p>@MatchaZenCafe</p>
                <p>Instagram | Facebook | Twitter</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-100">
            <p>&copy; 2024 Matcha Zen Café. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

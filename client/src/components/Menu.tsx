
import React from 'react';
import { Star, Heart, Leaf } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  popular?: boolean;
  vegan?: boolean;
}

interface MenuProps {
  setActiveSection?: (section: string) => void;
}

const Menu: React.FC<MenuProps> = ({ setActiveSection }) => {
  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Raspberry Matcha Latte",
      description: "Premium matcha blended with fresh raspberry puree and steamed oat milk",
      price: 600.50,
      category: "signature",
      popular: true,
      vegan: true
    },
    {
      id: 2,
      name: "Peach Matcha Tea",
      description: "Light and refreshing cold-brewed matcha with sweet peach essence",
      price: 500.75,
      category: "refreshing",
      vegan: true
    },
    {
      id: 3,
      name: "Blueberry Matcha Latte",
      description: "Creamy matcha latte infused with wild blueberry compote",
      price: 600.25,
      category: "signature",
      popular: true
    },
    {
      id: 4,
      name: "Classic Matcha",
      description: "Traditional ceremonial grade matcha whisked to perfection",
      price: 400.50,
      category: "traditional",
      vegan: true
    },
    {
      id: 5,
      name: "Caramel Apple Matcha Latte",
      description: "Autumn-inspired blend with caramelized apple and warming spices",
      price: 600.75,
      category: "seasonal",
      popular: true
    },
    {
      id: 6,
      name: "Pistachio Matcha Latte",
      description: "Rich and nutty with real pistachio cream and a hint of rose",
      price: 700.00,
      category: "premium"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Items', color: 'bg-green-600' },
    { id: 'signature', label: 'Signature', color: 'bg-green-500' },
    { id: 'traditional', label: 'Traditional', color: 'bg-green-700' },
    { id: 'seasonal', label: 'Seasonal', color: 'bg-orange-500' },
    { id: 'premium', label: 'Premium', color: 'bg-purple-500' }
  ];

  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold matcha-text-gradient mb-4">
            Our Matcha Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Carefully crafted beverages using the finest ceremonial grade matcha from Kyoto
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.id
                  ? `${category.color} text-white shadow-lg`
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-green-300'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 
                       transform hover:scale-105 overflow-hidden border border-green-100"
            >
              <div className="relative p-6">
                {/* Badges */}
                <div className="absolute top-4 right-4 flex gap-2">
                  {item.popular && (
                    <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      Popular
                    </div>
                  )}
                  {item.vegan && (
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Leaf className="h-3 w-3" />
                      Vegan
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-600">₹{item.price}</span>
                  <button
                    onClick={() => setActiveSection('order')}
                    className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium 
                             hover:bg-green-700 transition-colors duration-300 flex items-center gap-2"
                  >
                    <Heart className="h-4 w-4" />
                    Add to Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setActiveSection('order')}
            className="matcha-gradient text-white px-8 py-4 rounded-full text-lg font-semibold 
                     shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Order Your Favorites
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;

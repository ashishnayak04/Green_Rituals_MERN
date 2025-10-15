import React, { useState } from 'react';
import { Plus, Minus, ShoppingCart, Trash2, Check } from 'lucide-react';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  size: 'small' | 'medium' | 'large';
  customizations: string[];
}

interface OrderProps {
  setActiveSection?: (section: string) => void;
}

const Order: React.FC<OrderProps> = ({ setActiveSection }) => {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const menuItems = [
    { id: 1, name: "Raspberry Matcha Latte", price: 552.5 },
    { id: 2, name: "Peach Matcha Tea", price: 480.22 },
    { id: 3, name: "Blueberry Matcha Latte", price: 600.25 },
    { id: 4, name: "Classic Matcha", price: 400.50 },
    { id: 5, name: "Caramel Apple Matcha Latte", price: 600.75 },
    { id: 6, name: "Pistachio Matcha Latte", price: 700.00 }
  ];

  const sizeMultipliers = {
    small: 1,
    medium: 1.3,
    large: 1.6
  };

  const addToCart = (item: any, size: 'small' | 'medium' | 'large' = 'medium') => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id && cartItem.size === size);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id && cartItem.size === size
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, {
        id: item.id,
        name: item.name,
        price: item.price * sizeMultipliers[size],
        quantity: 1,
        size,
        customizations: []
      }]);
    }
  };

  const updateQuantity = (id: number, size: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => !(item.id === id && item.size === size)));
    } else {
      setCart(cart.map(item =>
        item.id === id && item.size === size
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const customerName = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const pickupTime = formData.get('pickupTime') as string;

    const orderData = {
      customerName,
      phone,
      pickupTime,
      items: cart.map(({ id, name, size, quantity, price }) => ({
        itemId: id,
        name,
        size,
        quantity,
        price
      })),
      totalPrice: getTotalPrice()
    };

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        setOrderSubmitted(true);
        setCart([]);
        setShowOrderForm(false);
        form.reset();
      } else {
        console.error('Error submitting order:', await res.text());
      }
    } catch (err) {
      console.error('Network error:', err);
    }
  };

  if (orderSubmitted) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="bg-green-100 rounded-full p-8 mx-auto mb-6 w-32 h-32 flex items-center justify-center">
            <Check className="h-16 w-16 text-green-600" />
          </div>
          <h2 className="text-4xl font-bold text-green-600 mb-4">Order Confirmed!</h2>
          <p className="text-xl text-gray-600 mb-6">
            Thank you for your order. Your matcha will be ready in 10-15 minutes.
          </p>
          <button
            onClick={() => setActiveSection('home')}
            className="matcha-gradient text-white px-8 py-4 rounded-full text-lg font-semibold 
                     shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Back to Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-green-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold matcha-text-gradient mb-4">
            Place Your Order
          </h2>
          <p className="text-xl text-gray-600">
            Customize your perfect matcha experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Select Your Drinks</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h4>
                  <p className="text-gray-600 mb-4">Starting at ₹{item.price.toFixed(2)}</p>
                  <div className="space-y-2">
                    {Object.entries(sizeMultipliers).map(([size, multiplier]) => (
                      <div key={size} className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 capitalize">
                          {size} - ₹{(item.price * multiplier).toFixed(2)}
                        </span>
                        <button
                          onClick={() => addToCart(item, size as any)}
                          className="bg-green-600 text-white px-3 py-1 rounded-full text-sm 
                                   hover:bg-green-700 transition-colors flex items-center gap-1"
                        >
                          <Plus className="h-3 w-3" />
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <ShoppingCart className="h-6 w-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Your Order</h3>
            </div>

            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map((item, index) => (
                    <div key={`${item.id}-${item.size}-${index}`} className="flex justify-between items-center border-b border-gray-100 pb-4">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-500 capitalize">{item.size}</p>
                        <p className="text-sm font-semibold text-green-600">₹{item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="bg-gray-100 rounded-full p-1 hover:bg-gray-200"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="bg-gray-100 rounded-full p-1 hover:bg-gray-200"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, 0)}
                          className="bg-red-100 text-red-600 rounded-full p-1 hover:bg-red-200 ml-2"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center text-lg font-bold mb-4">
                    <span>Total:</span>
                    <span className="text-green-600">₹{getTotalPrice().toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => setShowOrderForm(true)}
                    className="w-full matcha-gradient text-white py-3 rounded-full font-semibold 
                             hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {showOrderForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Order</h3>
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Time</label>
                  <select
                    name="pickupTime"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select pickup time</option>
                    <option value="asap">ASAP (15-20 mins)</option>
                    <option value="30min">In 30 minutes</option>
                    <option value="1hour">In 1 hour</option>
                    <option value="2hour">In 2 hours</option>
                  </select>
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowOrderForm(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-full font-semibold hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 matcha-gradient text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    Place Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Order;

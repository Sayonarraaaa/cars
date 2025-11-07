import React from 'react';

const About = () => {
  return (
    <div className="w-full bg-transparent py-16 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 text-white">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">About A-Wheels</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for premium pre-owned vehicles since 2025.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://cdna.artstation.com/p/assets/images/images/021/986/194/original/mikhail-sharov-gtr-r35-1-breakdown.gif?1573677903"
              alt="A-Wheels Team"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-white mb-6 leading-relaxed">
              We’re dedicated to transforming the used car buying experience through transparency, quality, and exceptional service.
            </p>
            <h2 className="text-2xl font-bold text-white mb-4">Why Customers Trust Us</h2>
            <ul className="space-y-3 text-white">
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 mt-1">✓</span>
                <span><strong>Vetted for Quality:</strong> Every vehicle undergoes a meticulous inspection to ensure it meets our high standards.</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 mt-1">✓</span>
                <span><strong>Transparent Pricing:</strong> No hidden fees. We believe in a straightforward and honest purchasing process.</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 mt-1">✓</span>
                <span><strong>Personalized Service:</strong> From browsing to delivery, our team is dedicated to providing a seamless and exceptional experience.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Card from '../../components/ui/card.jsx';
import PrimaryButton from '../../components/ui/primarybutton.jsx';

const cars = [
  { id: 1, make: 'McLaren', model: '720S', year: 2021, price: 25000, image: 'https://cdn.justluxe.com/articles/images/news/1631475948470.jpg' },
  { id: 2, make: 'Lamborghini', model: 'Urus', year: 2021, price: 250000, image: 'https://news.dupontregistry.com/wp-content/uploads/2025/05/download-2025-07-22T110706.912-scaled.jpeg' },
  { id: 3, make: 'Lamborghini', model: 'Sian FKP 37', year: 2023, price: 35000, image: 'https://luxurypulse.com/img/pictures/67352dfcd3186le_02.jpeg' },
  { id: 4, make: 'McLaren', model: 'P1', year: 2021, price: 520000, image: 'https://www.topgear.com/sites/default/files/images/news-article/2017/06/bb084b0f12a0715bb0c23572d462c7b9/image_14884479053571.jpg' },
  { id: 5, make: 'Porsche', model: '911 GT3 RS', year: 2016, price: 214788, image: 'https://d2blhp03rkvfi4.cloudfront.net/cache/width_1920/car/car-491623/photo/2016-porsche-911--gt3--rs-219998-47593574.webp' },
  { id: 6, make: 'Rolls-Royce', model: 'Phantom Drophead Coupe', year: 2018, price: 179998, image: 'https://news.dupontregistry.com/wp-content/uploads/2025/05/download-2025-07-22T110210.250-1140x855.jpeg' },
  { id: 7, make: 'McLaren', model: 'Artura Spider', year: 2025, price: 325990, image: 'https://d2blhp03rkvfi4.cloudfront.net/cache/width_1920/car/car-488238/photo/2025-mclaren-artura-332048-752391424.webp' },
  { id: 8, make: 'Bentley', model: 'Continental GT V8 S AWD Coupe', year: 2024, price: 225000, image: 'https://news.dupontregistry.com/wp-content/uploads/2025/05/download-2025-07-22T110349.288.jpeg' },
  { id: 9, make: 'Aston Martin', model: 'DB12', year: 2025, price: 246990, image: 'https://news.dupontregistry.com/wp-content/uploads/2025/05/download-2025-07-22T110442.423.jpeg' },
  { id: 10, make: 'Dodge', model: 'Challenger SRT Hellcat', year: 2021, price: 99800, image: 'https://news.dupontregistry.com/wp-content/uploads/2025/05/download-2025-07-22T110541.170-1140x760.jpeg' },
];

const Listing = () => {
  const { openCart, onAddToCart, cartItems } = useOutletContext();
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 6;

  const filteredCars = cars.filter(car =>
    car.make.toLowerCase().includes(search.toLowerCase()) ||
    car.model.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCars.length / carsPerPage);
  const currentCars = filteredCars.slice(
    (currentPage - 1) * carsPerPage,
    currentPage * carsPerPage
  );

  return (
    <div className="w-full py-12 bg-transparent text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white tracking-tight">
          Choose your Dream Car
        </h1>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <input
            type="text"
            placeholder="Search by make or model..."
            className="w-full p-4 border border-white-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:shadow-md text-white-800"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Car Grid */}
        {currentCars.length === 0 ? (
          <div className="text-center py-16 text-white">
            <p className="text-gray-300 text-lg">No cars match your search.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
              {currentCars.map(car => (
                <Card
                  key={car.id}
                  car={car}
                  onAddToCart={onAddToCart}
                  isAdded={cartItems.some(item => item.id === car.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="flex flex-wrap justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-gray-800"
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-4 py-2 rounded-xl transition-all duration-300 ${currentPage === i + 1
                        ? 'bg-purple-600 text-white shadow-md hover:bg-purple-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm text-gray-800'
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-gray-800"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default Listing;

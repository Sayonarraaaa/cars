import React from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import PrimaryButton from '../../components/ui/primarybutton.jsx';
import Card from '../../components/ui/card.jsx';

const LandingPage = () => {
  const navigate = useNavigate();
  const { openInfoModal } = useOutletContext();

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury sports car" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-purple-950/50 to-transparent"></div>
        </div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl text-white font-black tracking-tighter mb-4">
            Drive Your Ambition
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-8 text-gray-200">
            Discover a curated collection of premium vehicles, backed by quality and trust.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <PrimaryButton label="Click Me to Explore Collection" onClick={() => navigate('/listing')} intent="accent" size="lg" />
            <PrimaryButton label="Click Me to Learn Why A-Wheels?" onClick={(e) => openInfoModal(e)} intent="secondary" size="lg" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-20 bg-white/5 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">Why Choose A-Wheels?</h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Premium service, transparent pricing, and a seamless buying experience.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card icon="💎" title="Curated Excellence" description="Every vehicle in our collection is hand-picked and rigorously inspected to meet the highest standards of quality and performance." />
            <Card icon="💻" title="Seamless Digital Experience" description="Browse, finance, and purchase your dream car from the comfort of your home with our intuitive online platform." />
            <Card icon="🚚" title="White-Glove Delivery" description="Enjoy a personalized handover experience. We deliver your new vehicle directly to your doorstep, ready to drive." />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-white/5 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">
          Ready to Drive Home?
        </h3>
        <p className="mb-10 text-gray-300 max-w-2xl mx-auto leading-relaxed text-lg">
          Join thousands of happy customers who found their perfect car with us.
        </p>
        <PrimaryButton
          label="View Inventory"
          onClick={() => navigate('/listing')}
          intent="outline"
          size="xl"
          className="px-10 py-5 text-xl font-semibold rounded-full hover:scale-105 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)] transition-all duration-300 ease-in-out shadow-lg"
        />
      </section>

      {/* Footer */}
      <footer className="w-full bg-transparent text-white py-8 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} A-Wheels. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
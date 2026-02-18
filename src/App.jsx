import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';

function App() {
  return (
    <div className="min-h-screen bg-sneaker-black">
      <Header />
      <Hero />
      <FeaturedProducts />
      <Testimonials />
      <Newsletter />
    </div>
  );
}

export default App;

import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-sneaker-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sneaker-black via-sneaker-gray to-sneaker-black opacity-50"></div>

      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-sneaker-accent rounded-full filter blur-[120px] opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-[150px] opacity-10"></div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
          Step Into
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            Greatness
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto font-light">
          Discover the latest collection of premium sneakers. Elevate your style with our exclusive designs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-sneaker-black font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Shop Now
          </button>
          <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-sneaker-black transition-all duration-300">
            Explore Collection
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-500 text-sm">Unique Designs</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">50K+</div>
            <div className="text-gray-500 text-sm">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">100%</div>
            <div className="text-gray-500 text-sm">Authentic</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;

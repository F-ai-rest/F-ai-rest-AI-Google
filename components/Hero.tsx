import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative text-white py-32 md:py-48 min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gray-900 opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1696204521362-387a63442a84?q=80&w=1932&auto=format&fit=crop')", 
          opacity: 0.2 
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-transparent to-gray-900"></div>

      <div className="container mx-auto px-6 text-center z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight">
          Pioneering the Future with <span className="gradient-text">Intelligent Solutions</span>
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300 mb-8">
          We are an AI & Data Science consultancy dedicated to transforming businesses through cutting-edge technology and data-driven strategies.
        </p>
        <a
          href="#quotation"
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
        >
          Get a Free Quote
        </a>
      </div>
    </section>
  );
};

export default Hero;
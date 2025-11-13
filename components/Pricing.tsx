import React from 'react';
import type { PricingPackage } from '../types';

interface PricingProps {
  packages: PricingPackage[];
}

const Pricing: React.FC<PricingProps> = ({ packages }) => {
  return (
    <section id="pricing" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Transparent AI Services <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-lg text-gray-400 mt-2 max-w-3xl mx-auto">
            Choose the AI services that align with your business goals and budget. All packages include dedicated support and can be customized.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-gray-900 rounded-lg shadow-lg p-8 flex flex-col relative overflow-hidden transition-all duration-300 transform hover:-translate-y-2 ${pkg.featured ? 'border-2 border-blue-500 md:scale-105' : 'border border-gray-700'}`}
            >
              {pkg.featured && (
                <div className="absolute top-4 -right-10 bg-blue-500 text-center text-white text-xs font-bold py-1 w-32 transform rotate-45">
                  POPULAR
                </div>
              )}
              <div className="mb-6">{pkg.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{pkg.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow">{pkg.description}</p>
              <div className="mb-6">
                <p className="text-3xl font-extrabold text-white">{pkg.price}</p>
                <p className="text-sm text-gray-400">{pkg.period}</p>
              </div>
              <ul className="space-y-3 text-gray-300 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <a
                  href="#quotation"
                  className="block text-center w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
                >
                  Get Started
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

import React, { useState, useMemo } from 'react';
import type { PricingPackage, PortfolioSnippet } from '../types';

interface QuotationProps {
  packages: PricingPackage[];
  portfolioSnippets: PortfolioSnippet[];
}

const Quotation: React.FC<QuotationProps> = ({ packages, portfolioSnippets }) => {
  const [selectedServices, setSelectedServices] = useState<Record<string, boolean>>({});
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    businessSize: '',
    industry: '',
    timeline: '',
    challenges: '',
  });

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => ({ ...prev, [serviceId]: !prev[serviceId] }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const selectedIds = Object.keys(selectedServices).filter(id => selectedServices[id]);
    if (selectedIds.length === 0) {
      alert('Please select at least one service.');
      return;
    }
    const fullData = {
      ...formData,
      services: selectedIds,
    };
    console.log('Quotation Request:', fullData);
    alert('Thank you! Your quotation request has been submitted. We\'ll contact you within 24 hours.');
    setFormData({
        businessName: '', contactName: '', email: '', phone: '',
        businessSize: '', industry: '', timeline: '', challenges: '',
    });
    setSelectedServices({});
  };

  const { minTotal, maxTotal, count } = useMemo(() => {
    return packages.reduce(
      (acc, pkg) => {
        if (selectedServices[pkg.id]) {
          acc.minTotal += pkg.minPrice;
          acc.maxTotal += pkg.maxPrice;
          acc.count += 1;
        }
        return acc;
      },
      { minTotal: 0, maxTotal: 0, count: 0 }
    );
  }, [selectedServices, packages]);

  return (
    <section id="quotation" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Request a <span className="gradient-text">Quote</span>
          </h2>
          <p className="text-lg text-gray-400 mt-2">
            Get a tailored quote for transforming your business with AI.
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit}>
            {/* Service Selection */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-2">1. Select Services</h3>
              <p className="text-gray-400 mb-6">Choose the AI services that best fit your business needs.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {packages.map(pkg => (
                  <div
                    key={pkg.id}
                    onClick={() => handleServiceToggle(pkg.id)}
                    className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 ${selectedServices[pkg.id] ? 'bg-gray-700 border-blue-500' : 'bg-gray-900 border-gray-700 hover:border-gray-500'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="pr-4">
                        <h4 className="font-bold text-white text-lg">{pkg.title}</h4>
                        <p className="text-sm text-gray-300 mt-1">{pkg.price}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={!!selectedServices[pkg.id]}
                        readOnly
                        className="w-5 h-5 rounded mt-1 text-blue-500 bg-gray-800 border-gray-600 focus:ring-blue-500 flex-shrink-0"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Estimated Total */}
            {count > 0 && (
              <div className="mb-12 p-8 rounded-lg text-center bg-gradient-to-r from-blue-900/50 to-purple-900/50">
                <h3 className="text-xl font-semibold text-white">Estimated Investment Range</h3>
                <p className="text-4xl md:text-5xl font-extrabold text-white my-2">
                  £{minTotal.toLocaleString()} - £{maxTotal.toLocaleString()}
                </p>
                <p className="text-gray-400">Final quote provided after consultation.</p>
              </div>
            )}

            {/* Portfolio Snippets */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-2">Portfolio & Success Stories</h3>
              <p className="text-gray-400 mb-6">Real results from businesses we've helped transform:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolioSnippets.map((snippet, i) => (
                    <div key={i} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                        <h4 className="font-bold text-blue-400">{snippet.title}</h4>
                        <p className="text-sm text-gray-400 my-2"><strong>Challenge:</strong> {snippet.challenge}</p>
                        <div className="mt-2 p-2 bg-green-900/50 rounded text-green-300 text-sm font-semibold">
                            ✅ {snippet.result}
                        </div>
                    </div>
                ))}
              </div>
            </div>
            
            {/* Business Information */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">2. Your Business Information</h3>
              <p className="text-gray-400 mb-6">We'll review your requirements and schedule a free 30-minute consultation.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="businessName" className="block text-white mb-2">Business Name *</label>
                  <input type="text" id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} required className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label htmlFor="contactName" className="block text-white mb-2">Your Name *</label>
                  <input type="text" id="contactName" name="contactName" value={formData.contactName} onChange={handleChange} required className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white mb-2">Email Address *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                 <div>
                  <label htmlFor="phone" className="block text-white mb-2">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                    <label htmlFor="businessSize" className="block text-white mb-2">Business Size *</label>
                    <select id="businessSize" name="businessSize" value={formData.businessSize} onChange={handleChange} required className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Select...</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="200+">200+ employees</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="industry" className="block text-white mb-2">Industry *</label>
                    <input type="text" id="industry" name="industry" value={formData.industry} onChange={handleChange} required placeholder="e.g., Retail" className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="timeline" className="block text-white mb-2">Desired Timeline *</label>
                    <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange} required className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Select...</option>
                        <option value="urgent">Within 1 month - Urgent</option>
                        <option value="1-3months">1-3 months</option>
                        <option value="3-6months">3-6 months</option>
                        <option value="6+months">6+ months / Exploring options</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="challenges" className="block text-white mb-2">Current Business Challenges *</label>
                  <textarea id="challenges" name="challenges" value={formData.challenges} onChange={handleChange} required rows={5} placeholder="Tell us about the specific challenges you're facing..." className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
              </div>
            </div>
            
            <button type="submit" className="w-full md:w-auto mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-12 rounded-full transition-all duration-300">
              Request Detailed Quotation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Quotation;

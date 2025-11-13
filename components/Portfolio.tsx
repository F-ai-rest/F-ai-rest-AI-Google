
import React from 'react';
import type { Project } from '../types';

interface PortfolioProps {
  id: string;
  title: string;
  projects: Project[];
}

const Portfolio: React.FC<PortfolioProps> = ({ id, title, projects }) => {
  return (
    <section id={id} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          <p className="text-lg text-gray-400 mt-2">A Glimpse into Our Innovative Work</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-800 rounded-lg overflow-hidden group shadow-lg">
              <div className="relative">
                <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center p-4">
                  <p className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">{project.description}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-blue-400 text-sm font-medium mb-1">{project.category}</p>
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

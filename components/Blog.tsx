
import React from 'react';
import type { Post } from '../types';

interface BlogProps {
  id: string;
  title: string;
  posts: Post[];
}

const Blog: React.FC<BlogProps> = ({ id, title, posts }) => {
  return (
    <section id={id} className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          <p className="text-lg text-gray-400 mt-2">Insights and News from Our Experts</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post, index) => (
            <div key={index} className="bg-gray-900 rounded-lg overflow-hidden flex flex-col md:flex-row">
              <img src={post.imageUrl} alt={post.title} className="w-full md:w-1/3 h-64 md:h-auto object-cover" />
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">{post.date}</p>
                  <h3 className="text-2xl font-bold text-white mb-3 hover:gradient-text transition-all cursor-pointer">{post.title}</h3>
                  <p className="text-gray-400 mb-4">{post.excerpt}</p>
                </div>
                <div className="flex items-center">
                  <img src={post.author.imageUrl} alt={post.author.name} className="w-10 h-10 rounded-full mr-4" />
                  <div>
                    <p className="font-semibold text-white">{post.author.name}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

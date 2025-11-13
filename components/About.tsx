
import React from 'react';

const ValueProp: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="text-center">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-800 mb-4 mx-auto border-2 border-blue-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{children}</p>
  </div>
);


const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">About <span className="gradient-text">F-AI-REST</span></h2>
          <p className="text-lg text-gray-400 mt-2">Innovating for a Smarter, Fairer Tomorrow</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2232&auto=format&fit=crop" 
              alt="A diverse team collaborating in a modern office" 
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-lg">
            <p className="mb-6">
              F-AI-REST Consultancy was founded on the principle that artificial intelligence should be accessible, ethical, and transformative for businesses of all sizes. Our team of expert data scientists, machine learning engineers, and strategists work collaboratively to solve complex challenges and unlock new opportunities for our clients.
            </p>
            <p>
              We believe in a "FAIR" approach to AI – focusing on Fairness, Accountability, Interpretability, Reliability, and Security. This commitment ensures that our solutions are not only powerful but also responsible and trustworthy. From startups to enterprises, we provide the expertise to navigate the AI landscape and achieve sustainable growth.
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white">Our Core Principles</h3>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           <ValueProp
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
            title="SME Focused"
          >
            We specialize in creating affordable, high-impact AI solutions tailored for small and medium-sized businesses.
          </ValueProp>
          <ValueProp
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
            title="ROI Driven"
          >
            Every project is designed with a clear focus on delivering measurable returns and tangible business value.
          </ValueProp>
          <ValueProp
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
            title="Ethical & Reliable"
          >
            We build trustworthy AI systems based on fairness, transparency, and security, ensuring responsible innovation.
          </ValueProp>
        </div>
      </div>
    </section>
  );
};

export default About;

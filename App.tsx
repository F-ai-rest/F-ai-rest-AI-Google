import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import Pricing from './components/Pricing';
import Quotation from './components/Quotation';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import type { PricingPackage, PortfolioSnippet, Project, Post, Author } from './types';

const App: React.FC = () => {
  const pricingPackages: PricingPackage[] = [
    {
      id: 'readiness',
      icon: <div className="text-4xl">🔍</div>,
      title: 'AI Readiness Assessment',
      description: 'Perfect for businesses starting their AI journey and wanting to understand their opportunities.',
      price: '£2,500 - £3,500',
      period: '1-2 week engagement',
      features: ['Comprehensive business analysis', 'AI opportunity identification', 'Prioritized implementation roadmap', 'Technology recommendations', 'Budget & ROI projections', '30-day follow-up support'],
      minPrice: 2500,
      maxPrice: 3500,
    },
    {
      id: 'strategy',
      icon: <div className="text-4xl">🎯</div>,
      title: 'AI Strategy for SMEs',
      description: 'Develop a complete AI roadmap with clear milestones, ROI targets, and implementation plan.',
      price: '£5,000 - £8,000',
      period: '3-4 week engagement',
      features: ['Everything in Assessment, plus:', 'Detailed 12-month AI strategy', 'Process mapping & optimization', 'Vendor selection guidance', 'Risk assessment & mitigation', '60-day implementation support'],
      featured: true,
      minPrice: 5000,
      maxPrice: 8000,
    },
    {
      id: 'training',
      icon: <div className="text-4xl">📚</div>,
      title: 'AI Training for Teams',
      description: 'Empower your team with practical AI skills through customized workshops and training programs.',
      price: '£1,500 - £3,000',
      period: 'Per day / workshop',
      features: ['Customized training curriculum', 'Hands-on practical exercises', 'AI tools demonstration', 'Industry-specific use cases', 'Training materials & resources', 'Post-training support (30 days)'],
      minPrice: 1500,
      maxPrice: 3000,
    },
    {
      id: 'automation',
      icon: <div className="text-4xl">⚙️</div>,
      title: 'Business Automation',
      description: 'Streamline operations with intelligent automation solutions tailored to your business processes.',
      price: '£8,000 - £25,000',
      period: 'Based on complexity',
      features: ['Process analysis & design', 'Custom automation implementation', 'System integration', 'Testing & quality assurance', 'Team training on new systems', '90-day support & optimization'],
      minPrice: 8000,
      maxPrice: 25000,
    },
    {
      id: 'analytics',
      icon: <div className="text-4xl">📊</div>,
      title: 'Small Business Analytics',
      description: 'Transform your data into actionable insights with AI-powered analytics dashboards.',
      price: '£6,000 - £15,000',
      period: '6-8 week engagement',
      features: ['Data infrastructure assessment', 'Custom analytics dashboard', 'Predictive modeling setup', 'Reporting automation', 'Data visualization tools', '60-day support & training'],
      minPrice: 6000,
      maxPrice: 15000,
    },
    {
      id: 'custom',
      icon: <div className="text-4xl">🔧</div>,
      title: 'Custom AI Development',
      description: 'Bespoke AI solutions designed specifically for your unique business challenges and requirements.',
      price: '£15,000 - £50,000+',
      period: 'Based on scope',
      features: ['Requirements analysis & scoping', 'Custom AI model development', 'Full system integration', 'Rigorous testing & deployment', 'Comprehensive documentation', '6-month support & maintenance'],
      minPrice: 15000,
      maxPrice: 50000,
    },
  ];

  const portfolioSnippets: PortfolioSnippet[] = [
    { title: '🛍️ Local Retail Chain', service: 'Custom AI Development + Business Automation', challenge: 'Slow customer response times impacting sales', result: '85% faster responses, 23% sales increase, 3-month ROI' },
    { title: '🏭 Manufacturing SME', service: 'AI Strategy + Business Automation', challenge: 'Manual processes draining resources', result: '£15,000 annual savings, 40% efficiency improvement' },
    { title: '🔧 Service Business', service: 'AI Training + Implementation', challenge: 'Team overwhelmed by AI options', result: 'Internal AI management, 60% process automation' },
    { title: '📈 Professional Services', service: 'Small Business Analytics', challenge: 'Data-driven decision making', result: 'Real-time insights, 30% better resource allocation' },
    { title: '🏢 B2B Company', service: 'AI Readiness Assessment + Strategy', challenge: 'Unclear AI opportunities', result: 'Clear 12-month roadmap, prioritized quick wins' },
    { title: '💼 Consultancy Firm', service: 'Custom AI + Team Training', challenge: 'Competitive differentiation needed', result: 'AI-powered service offering, 50% capacity increase' },
  ];
  
  const projects: Project[] = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=2070&auto=format&fit=crop',
      title: 'AI-Powered Recommender',
      description: 'Developed a personalized product recommendation engine for an e-commerce platform, boosting sales by 25%.',
      category: 'E-commerce & Retail',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1621999699122-61d2a7f5da67?q=80&w=2070&auto=format&fit=crop',
      title: 'Defect Detection System',
      description: 'Implemented a computer vision model to automate quality control, reducing manufacturing defects by 95%.',
      category: 'Manufacturing',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1559526324-c1f275fbfa32?q=80&w=2070&auto=format&fit=crop',
      title: 'Fraud Detection Engine',
      description: 'Built a real-time anomaly detection system for a fintech company, preventing millions in fraudulent transactions.',
      category: 'Finance & Fintech',
    },
     {
      imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop',
      title: 'Diagnostic Imaging AI',
      description: 'Created an AI tool to assist radiologists in analyzing medical images, improving diagnostic accuracy and speed.',
      category: 'Healthcare',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1551843494-0a3e8d9b1d3a?q=80&w=1974&auto=format&fit=crop',
      title: 'Intelligent Support Chatbot',
      description: 'Deployed a natural language processing chatbot that resolved 70% of customer queries automatically.',
      category: 'Customer Service',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb122c294?q=80&w=2070&auto=format&fit=crop',
      title: 'Logistics Optimization',
      description: 'Optimized delivery routes for a logistics company using a machine learning model, cutting fuel costs by 18%.',
      category: 'Logistics & Supply Chain',
    },
  ];

  const posts: Post[] = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop',
      title: 'The Rise of Generative AI in Small Business',
      date: 'October 26, 2023',
      excerpt: 'Discover how generative AI is no longer just for big tech. Small businesses are leveraging this technology to innovate...',
      author: {
        name: 'Jane Doe',
        imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
      },
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
      title: '5 Data-Driven Strategies to Boost Your ROI',
      date: 'October 18, 2023',
      excerpt: 'Move beyond guesswork. We break down five practical, data-driven strategies that can lead to a significant return on investment.',
      author: {
        name: 'John Smith',
        imageUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
      },
    },
  ];


  return (
    <div className="bg-gray-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Pricing packages={pricingPackages} />
        <Portfolio id="portfolio" title="Our Work" projects={projects} />
        <Blog id="blog" title="Latest Insights" posts={posts} />
        <Quotation packages={pricingPackages} portfolioSnippets={portfolioSnippets} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
import React from 'react';
import { LogoIcon } from '../components/icons/LogoIcon';

interface LandingPageProps {
  onGetStarted: () => void;
}

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-lg h-full flex flex-col">
    <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center mb-6">
        {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-gray-300 flex-grow">{description}</p>
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="relative flex flex-col min-h-screen bg-gradient-to-br from-[#4c1d95] via-[#5b21b6] to-[#6d28d9] text-white overflow-x-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute -bottom-20 -right-4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -top-20 -right-4 w-80 h-80 bg-violet-600 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 z-10">
        <section className="py-20 sm:py-24 w-full">
          <div className="flex justify-center mb-6">
            <LogoIcon className="h-20 w-20 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
            TaskFlow AI
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-200">
            Supercharge your productivity with AI-powered task management. Organize, prioritize, and accomplish more with intelligent assistance.
          </p>
          <button
            onClick={onGetStarted}
            className="mt-10 bg-white text-indigo-600 font-semibold py-4 px-10 rounded-full text-lg shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-4 focus:ring-offset-purple-700 focus:ring-white"
          >
            Get Started Free
          </button>
        </section>
        
        <section className="w-full max-w-5xl mx-auto pb-20 px-4">
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <FeatureCard 
                    title="Smart Task Management" 
                    description="Create, organize, and track tasks with an intuitive interface. Set priorities, categories, and due dates effortlessly."
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>}
                />
                <FeatureCard 
                    title="AI-Powered Descriptions" 
                    description="Generate detailed task descriptions instantly using GPT-4. Let AI help you break down complex tasks into actionable steps."
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>}
                />
                <FeatureCard 
                    title="Visual Analytics" 
                    description="Track your progress with beautiful dashboards and statistics. See your productivity trends at a glance."
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="6" y1="20" x2="6" y2="16" />
                        <line x1="12" y1="20" x2="12" y2="4" />
                        <line x1="18" y1="20" x2="18" y2="10" />
                    </svg>}
                />
            </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
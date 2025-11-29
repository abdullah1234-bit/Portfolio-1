import React from 'react';
import { Download } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-darklighter transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I am an <span className="text-primary font-semibold">AI/ML Engineer</span> based in Lahore, Pakistan, with a passion for building intelligent systems. 
              Currently, I serve as a Lead Teacher at Corvit Systems, instructing on technical subjects including AI, Data Analysis, and Advanced Python.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Previously, I worked as an NLP Engineer at Al Jadeed Technologies, where I focused on projects tailored to Pakistan's specific needs. 
              My work involved developing <span className="text-secondary font-semibold">Urdu text classification models</span>, designing named entity recognition systems, 
              implementing sentiment analysis tools, and creating text summarization solutions.
            </p>
            
            <div className="pt-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:bg-primary dark:hover:bg-primary hover:text-white transition-colors">
                <Download size={18} />
                Download CV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="p-6 bg-gray-50 dark:bg-dark rounded-xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors shadow-sm">
                <h3 className="text-4xl font-bold text-primary mb-2">BS</h3>
                <p className="font-semibold mb-1">Electrical Engineering</p>
                <p className="text-sm text-gray-500">ITU (2020-2024)</p>
             </div>
             
             <div className="p-6 bg-gray-50 dark:bg-dark rounded-xl border border-gray-100 dark:border-gray-800 hover:border-secondary/50 transition-colors shadow-sm">
                <h3 className="text-4xl font-bold text-secondary mb-2">NLP</h3>
                <p className="font-semibold mb-1">Specialization</p>
                <p className="text-sm text-gray-500">Urdu Language Processing</p>
             </div>

             <div className="p-6 bg-gray-50 dark:bg-dark rounded-xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors shadow-sm col-span-1 sm:col-span-2">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M2 12h20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg">Problem Solver</h4>
                        <p className="text-gray-500 text-sm">Dedicated to advancing AI applications tailored to regional needs.</p>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { EXPERIENCE_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-dark transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gray-200 dark:bg-gray-700 top-0"></div>

          {EXPERIENCE_DATA.map((item, index) => (
            <div key={item.id} className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
              index % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}>
              
              {/* Dot */}
              <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 top-0 w-3.5 h-3.5 bg-primary rounded-full border-4 border-white dark:border-dark z-10"></div>

              {/* Content */}
              <div className="md:w-1/2 pl-8 md:pl-0">
                <div className={`bg-white dark:bg-darklighter p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow relative ${
                    index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'
                }`}>
                  {/* Arrow for desktop */}
                  <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white dark:bg-darklighter transform rotate-45 border-l border-b border-gray-100 dark:border-gray-700 ${
                      index % 2 === 0 ? '-left-2 border-r-0 border-t-0' : '-right-2 border-l-0 border-b-0 border-r border-t'
                  }`}></div>

                  <div className="flex items-center gap-2 mb-2 text-primary font-bold">
                    <Briefcase size={16} />
                    <span>{item.role}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-1 text-gray-800 dark:text-white">{item.company}</h3>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{item.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies?.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Empty Space for the other side of timeline on desktop */}
              <div className="hidden md:block md:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
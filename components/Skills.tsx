import React from 'react';
import { SKILLS_DATA, CERTIFICATIONS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-darklighter transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS_DATA.map((skill) => (
            <div key={skill.id} className="group p-6 bg-gray-50 dark:bg-dark rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <skill.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{skill.name}</h3>
              <p className="text-gray-500 text-sm mb-4 font-mono text-secondary">{skill.category}</p>
              <p className="text-gray-600 dark:text-gray-400">
                {skill.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications Mini Section */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold mb-8 text-center">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="flex items-center gap-4 p-4 pr-8 bg-gray-50 dark:bg-dark rounded-xl border border-gray-100 dark:border-gray-800">
                <div className="p-3 bg-yellow-500/10 rounded-full text-yellow-500">
                    <cert.icon size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-800 dark:text-white">{cert.title}</h4>
                    <p className="text-sm text-gray-500">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
import React from 'react';
import { Cpu, Server, Layout, Database, Sparkles, CheckCircle2 } from 'lucide-react';
import { CandidateInfo } from '../types';

interface CoreTechMatrixProps {
  coreTech: CandidateInfo['coreTechnologies'];
}

export const CoreTechMatrix: React.FC<CoreTechMatrixProps> = ({ coreTech }) => {
  const categories = [
    {
      title: 'Languages',
      icon: Cpu,
      items: coreTech.Languages || ['Java', 'JavaScript', 'SQL', 'C']
    },
    {
      title: 'Backend Engineering',
      icon: Server,
      items: coreTech.Backend || ['Spring Boot', 'REST APIs', 'JWT', 'Microservices']
    },
    {
      title: 'Frontend Development',
      icon: Layout,
      items: coreTech.Frontend || ['React', 'HTML', 'CSS']
    },
    {
      title: 'Data & Tools',
      icon: Database,
      items: coreTech.DataAndTools || ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Docker', 'JUnit', 'VS Code', 'CI/CD']
    },
    {
      title: 'Work Style & Core',
      icon: Sparkles,
      items: coreTech.WorkStyle || ['Teamwork', 'Adaptability', 'Quick Learning']
    }
  ];

  return (
    <section id="skills" className="py-16 md:py-20 bg-[#0A0A0A] border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] text-[#CCFF00]">
            TECHNICAL COMPETENCIES
          </h2>
          <p className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white">
            Core Architecture & Tech Stack
          </p>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Extracted directly from CV data covering the Java backend ecosystem, Spring Boot, React, database tuning, and cloud tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div 
                key={idx}
                className="p-6 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/5 border border-white/10 text-[#CCFF00] flex items-center justify-center font-bold">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-extrabold text-white text-base uppercase tracking-tight group-hover:text-[#CCFF00] transition-colors">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.items.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] transition-all cursor-default"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#CCFF00] group-hover:text-black" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

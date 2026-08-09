import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EducationItem } from '../types';

interface EducationProps {
  education: EducationItem[];
}

export const EducationSection: React.FC<EducationProps> = ({ education }) => {
  return (
    <section id="education" className="py-16 md:py-20 bg-[#0A0A0A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] text-[#CCFF00]">
            ACADEMIC DEGREES
          </h2>
          <p className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white">
            Education & Credentials
          </p>
        </div>

        <div className="max-w-4xl grid grid-cols-1 gap-6">
          {education.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-6 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 border border-white/10 text-[#CCFF00] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-lg uppercase tracking-tight">
                    {item.degree}
                  </h3>
                  <p className="text-xs font-black uppercase text-[#CCFF00] mt-0.5">
                    {item.institution}
                  </p>
                  <p className="text-xs text-white/60 mt-1 font-mono">
                    {item.details}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-white/80 text-xs font-mono shrink-0">
                <Calendar className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>{item.duration}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

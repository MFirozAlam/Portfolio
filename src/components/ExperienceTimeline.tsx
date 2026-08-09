import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, TrendingUp } from 'lucide-react';
import { ExperienceItem } from '../types';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ experience }) => {
  return (
    <section id="experience" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] text-[#CCFF00]">
            CAREER HISTORY
          </h2>
          <p className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white">
            Professional Engineering Roles
          </p>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Hands-on software development experience building RESTful microservices, query tuning, and real-time backend systems.
          </p>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-ml-px before:w-0.5 before:bg-white/10">
          {experience.map((item, idx) => (
            <div 
              key={item.id || idx}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}
            >
              
              {/* Timeline Center Badge */}
              <div className="flex items-center justify-center w-8 h-8 bg-[#CCFF00] text-black font-extrabold shrink-0 z-10 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Experience Card */}
              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-6 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all space-y-4">
                
                {/* Header Info */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 bg-[#CCFF00] text-black uppercase tracking-wider">
                      {item.company}
                    </span>
                    <span className="text-xs font-mono text-white/50 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#CCFF00]" />
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-white uppercase tracking-tight">
                    {item.role}
                  </h3>
                  
                  <div className="flex items-center gap-1 text-xs font-mono text-white/60">
                    <MapPin className="w-3.5 h-3.5 text-[#CCFF00]" />
                    <span className="uppercase">{item.location}</span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 pt-3 border-t border-white/10">
                  {item.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex gap-2 text-xs sm:text-sm text-white/80 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

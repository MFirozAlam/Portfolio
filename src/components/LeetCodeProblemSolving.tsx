import React from 'react';
import { Code2, Award, Zap, Brain, ExternalLink, CheckCircle2 } from 'lucide-react';

interface LeetCodeProps {
  leetcodeCount?: string;
  leetcodeUrl?: string;
}

export const LeetCodeProblemSolving: React.FC<LeetCodeProps> = ({
  leetcodeCount = "240+",
  leetcodeUrl = "https://leetcode.com/u/mdfirozalam04"
}) => {
  const topics = [
    { name: 'Arrays & Two Pointers', count: '65+' },
    { name: 'Strings & HashMap', count: '50+' },
    { name: 'Trees & Graphs', count: '40+' },
    { name: 'Dynamic Programming', count: '30+' },
    { name: 'SQL & Database Queries', count: '35+' },
    { name: 'Stack & Queue', count: '20+' }
  ];

  return (
    <section id="leetcode" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 md:p-12 bg-[#121212] border border-white/10 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/20 text-[#CCFF00] text-[10px] font-bold uppercase tracking-[0.3em]">
                <Code2 className="w-4 h-4" />
                <span>PROBLEM SOLVING & COMPETITIVE PROGRAMMING</span>
              </div>

              <div>
                <h2 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase text-white">
                  {leetcodeCount} <span className="text-[#CCFF00] not-italic">LeetCode</span> Solved
                </h2>
                <p className="text-white/70 text-sm sm:text-base mt-3 leading-relaxed">
                  Consistently practicing core Data Structures & Algorithms, Object-Oriented Design, and SQL query optimizations to build high-performance software.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {topics.map((t, idx) => (
                  <div key={idx} className="p-3 bg-white/5 border border-white/10 text-xs font-mono">
                    <div className="text-[#CCFF00] font-black text-base">{t.count}</div>
                    <div className="text-white/80 font-bold uppercase text-[10px] tracking-wider">{t.name}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#CCFF00] hover:bg-white text-black font-extrabold text-xs uppercase tracking-wider transition-all active:scale-95 shadow-lg"
                >
                  <span>VERIFY LEETCODE PROFILE</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Work Style & Development Badge */}
            <div className="lg:col-span-5 space-y-4 p-6 bg-black/60 border border-white/15">
              <h3 className="font-extrabold text-white text-base uppercase tracking-tight flex items-center gap-2">
                <Brain className="w-5 h-5 text-[#CCFF00]" />
                <span>ENGINEERING MINDSET</span>
              </h3>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 bg-white/5 border border-white/10">
                  <span className="text-white/40 uppercase font-black text-[9px] tracking-widest block mb-1">DEVELOPMENT CORE</span>
                  <p className="font-bold text-white text-sm">Java • Spring Boot • React • MySQL</p>
                </div>

                <div className="p-3 bg-white/5 border border-white/10">
                  <span className="text-white/40 uppercase font-black text-[9px] tracking-widest block mb-1">WORK STYLE</span>
                  <p className="font-bold text-[#CCFF00] text-sm">Teamwork • Adaptability • Quick Learning</p>
                </div>

                <div className="p-3 bg-white/5 border border-white/10">
                  <span className="text-white/40 uppercase font-black text-[9px] tracking-widest block mb-1">BACKEND OPTIMIZATION</span>
                  <p className="font-bold text-white text-sm">-65% Database Latency via Indexing & Query Tuning</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

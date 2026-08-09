import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Github, Code2, Award, Zap, FileCheck, ArrowDown, Database, ExternalLink, FileText } from 'lucide-react';
import { CandidateInfo } from '../types';

interface HeroProps {
  info: CandidateInfo;
  onOpenCvImporter: () => void;
  onScrollToProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ info, onOpenCvImporter, onScrollToProjects }) => {
  return (
    <section id="hero" className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-white/10 overflow-hidden">
      {/* Massive Editorial Watermark Overlay */}
      <div className="absolute -top-12 -left-10 text-[180px] sm:text-[260px] font-black text-white/[0.03] select-none pointer-events-none uppercase tracking-tighter">
        JAVA
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Header */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Auto-Populated Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/20 text-[#CCFF00] text-[10px] font-bold uppercase tracking-[0.3em]">
              <FileCheck className="w-3.5 h-3.5" />
              <span>DEVELOPER PORTFOLIO v.24 • CV AUTO-EXTRACTED</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-ping" />
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase italic tracking-tighter text-white leading-none">
                {info.name}
              </h1>
              <p className="mt-3 text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#CCFF00] not-italic">
                {info.title}
              </p>
            </div>

            {/* Contact & Location Badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-white/80 hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors">
                <MapPin className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span className="uppercase">{info.location}</span>
              </div>
              <a 
                href={`tel:${info.phone}`}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-white/80 hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>{info.phone}</span>
              </a>
              <a 
                href={`mailto:${info.email}`}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-white/80 hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>{info.email}</span>
              </a>
            </div>

            {/* Profile Summary */}
            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal border-l-2 border-[#CCFF00] pl-4">
              {info.profileSummary}
            </p>

            {/* Social Links & Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={info.cvLink || "https://classy-cassata-5d5317.netlify.app/"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#CCFF00] hover:bg-white text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <FileText className="w-4 h-4 text-black" />
                <span>VIEW ONLINE CV</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onScrollToProjects}
                className="px-6 py-3.5 border border-white/20 hover:border-[#CCFF00] text-white hover:text-[#CCFF00] font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all active:scale-95"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCvImporter}
                className="px-6 py-3.5 border border-white/20 hover:border-[#CCFF00] text-white hover:text-[#CCFF00] font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all active:scale-95"
              >
                <FileCheck className="w-4 h-4 text-[#CCFF00]" />
                <span>RE-PARSER / UPLOAD CV</span>
              </button>

              <div className="flex items-center gap-2 pl-2">
                <a
                  href={info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-white/20 hover:border-[#CCFF00] text-white hover:text-[#CCFF00] transition-all"
                  title="LINKEDIN"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-white/20 hover:border-[#CCFF00] text-white hover:text-[#CCFF00] transition-all"
                  title="GITHUB"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={info.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-white/20 hover:border-[#CCFF00] text-white hover:text-[#CCFF00] transition-all"
                  title="LEETCODE"
                >
                  <Code2 className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Quick Metrics Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            
            <div className="p-5 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all space-y-2 group">
              <div className="w-8 h-8 bg-white/5 border border-white/10 text-[#CCFF00] flex items-center justify-center font-bold">
                <Code2 className="w-4 h-4" />
              </div>
              <p className="text-3xl font-black text-[#CCFF00] group-hover:scale-105 transition-transform">
                {info.leetcodeCount}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                LeetCode Problems Solved
              </p>
            </div>

            <div className="p-5 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all space-y-2 group">
              <div className="w-8 h-8 bg-white/5 border border-white/10 text-[#CCFF00] flex items-center justify-center font-bold">
                <Zap className="w-4 h-4" />
              </div>
              <p className="text-3xl font-black text-[#CCFF00] group-hover:scale-105 transition-transform">
                5,000+
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                Daily API Requests
              </p>
            </div>

            <div className="p-5 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all space-y-2 group">
              <div className="w-8 h-8 bg-white/5 border border-white/10 text-[#CCFF00] flex items-center justify-center font-bold">
                <Database className="w-4 h-4" />
              </div>
              <p className="text-3xl font-black text-[#CCFF00] group-hover:scale-105 transition-transform">
                -65%
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                DB Latency Reduction
              </p>
            </div>

            <div className="p-5 bg-[#121212] border border-white/10 hover:border-[#CCFF00]/50 transition-all space-y-2 group">
              <div className="w-8 h-8 bg-white/5 border border-white/10 text-[#CCFF00] flex items-center justify-center font-bold">
                <Award className="w-4 h-4" />
              </div>
              <p className="text-3xl font-black text-[#CCFF00] group-hover:scale-105 transition-transform">
                MCA 7.24
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                Vinoba Bhave Univ.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

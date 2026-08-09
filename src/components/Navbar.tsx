import React from 'react';
import { Briefcase, Code, Cpu, FileText, User, Mail, Sparkles, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onOpenCvImporter: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  parsedMethod?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  onOpenCvImporter,
  darkMode,
  setDarkMode,
  parsedMethod
}) => {
  const navItems = [
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Core Tech', icon: Cpu },
    { id: 'projects', label: 'Projects', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'leetcode', label: 'LeetCode', icon: Sparkles },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0A0A0A]/90 border-b border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={() => scrollTo('hero')}
          className="cursor-pointer flex items-center gap-3 group"
        >
          <div className="w-9 h-9 bg-[#CCFF00] text-black font-black flex items-center justify-center text-sm tracking-tighter group-hover:bg-white transition-colors">
            FA
          </div>
          <div>
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#CCFF00] font-bold block leading-none mb-1">
              DEVELOPER PORTFOLIO v.24
            </span>
            <h1 className="font-extrabold text-white text-sm sm:text-base tracking-tight uppercase leading-none">
              M. FIROZ ALAM
            </h1>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all py-1 border-b-2 ${
                  isActive
                    ? 'text-[#CCFF00] border-[#CCFF00]'
                    : 'text-white/70 border-transparent hover:text-[#CCFF00]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Online CV link */}
          <a
            href="https://classy-cassata-5d5317.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider border border-[#CCFF00] text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black transition-all"
            title="Open Live CV Webpage"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Live CV</span>
          </a>

          {/* CV Importer / Auto-Populator Button */}
          <button
            onClick={onOpenCvImporter}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#CCFF00] text-black hover:bg-white transition-all active:scale-95 shadow-md"
            title="Parse or Auto-Extract CV Data"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Extract CV</span>
            <span className="sm:hidden">Parser</span>
            {parsedMethod && (
              <span className="bg-black/20 text-black text-[9px] px-1.5 py-0.5 font-mono uppercase">
                Active
              </span>
            )}
          </button>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 border border-white/20 text-white/80 hover:text-[#CCFF00] hover:border-[#CCFF00] transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#CCFF00]" /> : <Moon className="w-4 h-4 text-white" />}
          </button>
        </div>
      </div>
    </header>
  );
};

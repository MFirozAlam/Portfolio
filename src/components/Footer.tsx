import React from 'react';
import { Code, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black border-t border-white/10 text-xs font-mono text-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-extrabold text-white uppercase tracking-wider">
            MOHAMMAD FIROZ ALAM — JAVA FULL STACK DEVELOPER
          </p>
          <p className="text-[10px] text-white/40 mt-0.5">
            HYDERABAD, TELANGANA • MDFIROZALAM04@GMAIL.COM
          </p>
        </div>

        <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[10px] text-white/60">
          <span>BUILT WITH</span>
          <span className="text-[#CCFF00]">REACT • VITE • TAILWIND</span>
          <span>& CV ENGINE</span>
        </div>
      </div>
    </footer>
  );
};

import React, { useState, useEffect } from 'react';
import { CandidateInfo, Project } from './types';
import { INITIAL_PORTFOLIO_DATA } from './data/initialPortfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CoreTechMatrix } from './components/CoreTechMatrix';
import { ProjectShowcase } from './components/ProjectShowcase';
import { InteractiveDemoModal } from './components/InteractiveDemoModal';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { LeetCodeProblemSolving } from './components/LeetCodeProblemSolving';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { CVImporterModal } from './components/CVImporterModal';
import { Footer } from './components/Footer';

export default function App() {
  const [info, setInfo] = useState<CandidateInfo>(INITIAL_PORTFOLIO_DATA);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [isCvImporterOpen, setIsCvImporterOpen] = useState<boolean>(false);
  const [selectedProjectForDemo, setSelectedProjectForDemo] = useState<Project | null>(null);
  const [parsedMethod, setParsedMethod] = useState<string>('CV Data Auto-Loaded');

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleApplyNewCvData = (newData: CandidateInfo, method: string) => {
    setInfo(newData);
    setParsedMethod(method);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans antialiased selection:bg-[#CCFF00] selection:text-black transition-colors duration-300">
      
      {/* Top Banner */}
      <div className="bg-[#CCFF00] text-black text-xs font-bold py-2 px-4 text-center uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm">
        <span>⚡ DEVELOPER PORTFOLIO v.24 — AUTO-POPULATED FROM CV DATA (M. FIROZ ALAM)</span>
        <button
          onClick={() => setIsCvImporterOpen(true)}
          className="underline font-black hover:opacity-80 ml-2"
        >
          [EXTRACT DATA / UPLOAD CV]
        </button>
      </div>

      {/* Sticky Navigation */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenCvImporter={() => setIsCvImporterOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        parsedMethod={parsedMethod}
      />

      {/* Hero Section */}
      <Hero
        info={info}
        onOpenCvImporter={() => setIsCvImporterOpen(true)}
        onScrollToProjects={scrollToProjects}
      />

      {/* Core Technologies & Skills Matrix */}
      <CoreTechMatrix coreTech={info.coreTechnologies} />

      {/* Projects Showcase (Auto-populated from CV) */}
      <ProjectShowcase
        projects={info.projects}
        onSelectProjectForDemo={(p) => setSelectedProjectForDemo(p)}
      />

      {/* Work Experience Timeline */}
      <ExperienceTimeline experience={info.experience} />

      {/* LeetCode & Problem Solving Stats */}
      <LeetCodeProblemSolving
        leetcodeCount={info.leetcodeCount}
        leetcodeUrl={info.leetcode}
      />

      {/* Academic Education */}
      <EducationSection education={info.education} />

      {/* Contact Section */}
      <ContactSection info={info} />

      {/* Footer */}
      <Footer />

      {/* Interactive Project Simulator Modal */}
      <InteractiveDemoModal
        project={selectedProjectForDemo}
        onClose={() => setSelectedProjectForDemo(null)}
      />

      {/* Automatic CV Importer / Re-Populator Modal */}
      <CVImporterModal
        isOpen={isCvImporterOpen}
        onClose={() => setIsCvImporterOpen(false)}
        onApplyData={handleApplyNewCvData}
      />

    </div>
  );
}

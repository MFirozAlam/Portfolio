import React, { useState } from 'react';
import { Code, ExternalLink, Github, Play, Sparkles, Search, Layers, Filter } from 'lucide-react';
import { Project } from '../types';

interface ProjectShowcaseProps {
  projects: Project[];
  onSelectProjectForDemo: (proj: Project) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projects, onSelectProjectForDemo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Frontend', 'Backend / SQL', 'Mobile', 'Full Stack'];

  const filteredProjects = projects.filter(proj => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      proj.descriptionBullets.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] text-[#CCFF00]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EXTRACTED & AUTO-POPULATED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white">
              Featured Software Engineering Work
            </h2>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              All projects below were extracted directly from CV data with interactive live state simulators and source repository links.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Filter by tech (e.g. React, Java)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs font-mono border border-white/20 bg-[#121212] text-white placeholder-white/40 focus:outline-none focus:border-[#CCFF00]"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-[#CCFF00] text-black shadow-md'
                  : 'bg-[#121212] border border-white/20 text-white/70 hover:text-[#CCFF00] hover:border-[#CCFF00]'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="text-xs text-white/40 ml-auto font-mono">
            SHOWING {filteredProjects.length} OF {projects.length} PROJECTS
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#121212] border border-white/10 hover:border-[#CCFF00]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              
              {/* Card Top Banner */}
              <div className="p-6 space-y-4">
                
                {/* Category & Badge */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest bg-white/5 border border-white/20 text-[#CCFF00]">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-[#CCFF00] text-black uppercase tracking-wider">
                      ★ Featured
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-black text-white group-hover:text-[#CCFF00] transition-colors uppercase tracking-tight">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs font-mono text-white/50 mt-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[10px] font-bold border border-white/15 text-white/80 uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Description Bullets from CV */}
                <div className="pt-2 border-t border-white/10 space-y-2">
                  {project.descriptionBullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex gap-2 text-xs text-white/70 leading-relaxed">
                      <span className="text-[#CCFF00] font-bold">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-4 bg-black/40 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => onSelectProjectForDemo(project)}
                  className="flex-1 py-2.5 px-3 bg-[#CCFF00] hover:bg-white text-black font-extrabold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Simulator</span>
                </button>

                {project.liveDemoUrl && project.liveDemoUrl.startsWith('http') && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 border border-[#CCFF00] text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black font-extrabold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                    title="Open Live App in New Tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live App</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 border border-white/20 text-white hover:text-[#CCFF00] hover:border-[#CCFF00] transition-colors"
                    title="View Source on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 p-6 border border-dashed border-white/20 text-white/60 space-y-3">
            <p className="font-bold text-sm uppercase tracking-wider">No projects found matching current filter.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="px-4 py-2 bg-[#CCFF00] text-black text-xs font-black uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

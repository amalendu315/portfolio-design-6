import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Sparkles, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../lib/data';
import { Project } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { projects } = PORTFOLIO_DATA;
  const [selectedTech, setSelectedTech] = useState<string>('all');

  // Extract all unique tech tags
  const allTechTags = Array.from(
    new Set(projects.flatMap((p) => p.tech))
  );

  const filteredProjects = selectedTech === 'all'
    ? projects
    : projects.filter((p) => p.tech.includes(selectedTech));

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="font-mono text-cyan-400 font-semibold text-lg">03.</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">Featured Projects</h2>
          <div className="h-[1px] bg-slate-800 flex-1 ml-4 max-w-xs sm:max-w-md" />
        </motion.div>

        {/* Tech Tag Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          <span className="font-mono text-xs text-slate-400 mr-2 flex items-center gap-1">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            Filter by Tech:
          </span>
          <button
            onClick={() => setSelectedTech('all')}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium transition-all ${
              selectedTech === 'all'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All Projects
          </button>
          {allTechTags.map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium transition-all ${
                selectedTech === tech
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {tech}
            </button>
          ))}
        </motion.div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              className="glass-panel-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between group h-full relative"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-cyan-400 bg-cyan-950/80 border border-cyan-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                    {project.type}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                        aria-label="GitHub Repository"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3
                  onClick={() => onSelectProject(project)}
                  className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors cursor-pointer flex items-center justify-between"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Key Metric if available */}
                {project.metrics && (
                  <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-xs font-mono text-cyan-300">
                    💡 {project.metrics}
                  </div>
                )}
              </div>

              {/* Bottom Tech Pills & Action */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onSelectProject(project)}
                  className="w-full py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Inspect Case Study & Demo</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

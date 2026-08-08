import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Cpu, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { TechIcon } from './TechIcons';
import { PORTFOLIO_DATA } from '../lib/data';

export default function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'three', label: '3D & Graphics' },
  ];

  const filteredSkills = activeCategory === 'all'
    ? skills.technical
    : skills.technical.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="font-mono text-cyan-400 font-semibold text-lg">02.</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">Skills & Tech Stack</h2>
          <div className="h-[1px] bg-slate-800 flex-1 ml-4 max-w-xs sm:max-w-md" />
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Technical Competency Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="glass-panel-interactive rounded-2xl p-6 flex flex-col justify-between space-y-4 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-500/20 group-hover:border-cyan-400 group-hover:scale-105 transition-all">
                      <TechIcon name={skill.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base">{skill.name}</h3>
                      <span className="font-mono text-xs text-cyan-400/80 capitalize">{skill.category || 'core'}</span>
                    </div>
                  </div>
                  {skill.level && (
                    <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-lg">
                      {skill.level}%
                    </span>
                  )}
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {skill.description || 'Proficient in building scalable, production-grade applications.'}
                </p>
              </div>

              {/* Progress Bar */}
              {skill.level && (
                <div className="space-y-1.5 pt-2">
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Developer Tools & Environment Chips */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="glass-panel rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Wrench className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-slate-100 text-lg sm:text-xl">Tools & Infrastructure</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.tools.map((tool) => (
              <div
                key={tool}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 font-mono text-xs transition-all hover:scale-105"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

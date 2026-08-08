import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Code2, MapPin, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../lib/data';

export default function AboutSection() {
  const { about, education } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-cyan-400 font-semibold text-lg">01.</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">About Me</h2>
          <div className="h-[1px] bg-slate-800 flex-1 ml-4 max-w-xs sm:max-w-md" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {about.text1}
              </p>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {about.text2}
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {about.highlights?.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-4 rounded-xl text-center space-y-1 hover:border-cyan-500/30 transition-all"
                >
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm sm:text-base font-bold text-cyan-300">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education & Academic Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            {education && (
              <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />

                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 text-lg sm:text-xl">{education.degree}</h3>
                    <p className="font-mono text-sm text-cyan-400">{education.institution}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-xs text-slate-400 border-y border-slate-800/80 py-3">
                  <span>GPA: <strong className="text-slate-200">{education.gpa}</strong></span>
                  <span>{education.period}</span>
                </div>

                {/* Coursework list */}
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold block">
                    Core Coursework
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    {education.coursework.map((course, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Honors */}
                {education.honors && (
                  <div className="pt-2 border-t border-slate-800/60">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                      <Award className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{education.honors.join(' • ')}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

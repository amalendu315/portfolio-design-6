import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, ExternalLink, GraduationCap, Briefcase, Award, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../lib/data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const { hero, education, skills, experience, projects } = PORTFOLIO_DATA;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#030712]/85 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl glass-panel border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Top Bar */}
          <div className="p-6 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-100 text-lg">{hero.name} — Curriculum Vitae</h2>
                <p className="font-mono text-xs text-cyan-400">Software Engineer (Full-Stack)</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Resume Body */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 font-mono text-xs text-slate-300">
            {/* Header / Contacts */}
            <div className="border-b border-slate-800 pb-4 space-y-2">
              <div className="text-sm font-bold text-slate-100">{hero.name}</div>
              <div className="text-slate-400">{hero.email} • San Francisco, CA • github.com/jamiechen</div>
            </div>

            {/* Education */}
            {education && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" /> Education
                </div>
                <div className="flex justify-between font-bold text-slate-100">
                  <span>{education.degree}</span>
                  <span>{education.period}</span>
                </div>
                <div className="text-slate-400">{education.institution} • GPA: {education.gpa}</div>
              </div>
            )}

            {/* Technical Skills */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Technical Skills</div>
              <div className="space-y-1 text-slate-300">
                <div><strong className="text-slate-100">Languages & Frameworks:</strong> TypeScript, JavaScript (ES6+), React, Next.js, Node.js, Express, HTML5/CSS3</div>
                <div><strong className="text-slate-100">Databases & Tools:</strong> PostgreSQL, Prisma, tRPC, Three.js, Docker, Git, AWS, Tailwind CSS</div>
              </div>
            </div>

            {/* Projects Overview */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-4 h-4" /> Featured Key Projects
              </div>
              {projects.map((p) => (
                <div key={p.id} className="space-y-1">
                  <div className="flex justify-between font-bold text-slate-200">
                    <span>{p.title}</span>
                    <span className="text-cyan-400 font-normal">{p.type}</span>
                  </div>
                  <p className="text-slate-400">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between">
            <span className="font-mono text-xs text-slate-500">PDF Version generated 2026</span>
            <button
              onClick={() => {
                alert("Simulated PDF download: 'Jamie_Chen_FullStack_Resume.pdf'");
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

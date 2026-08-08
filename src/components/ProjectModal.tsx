import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Code2, Sparkles, Terminal, Activity } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'demo'>('overview');

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#030712]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl glass-panel border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-6 border-b border-slate-800/80 flex items-start justify-between bg-slate-950/60">
            <div>
              <span className="font-mono text-xs font-semibold text-cyan-400 bg-cyan-950/80 border border-cyan-500/30 px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                {project.type}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-950/40 px-6">
            {(['overview', 'architecture', 'demo'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-4 font-mono text-xs font-semibold uppercase tracking-wider transition-all relative ${
                  activeTab === tab ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="modalTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                    Project Summary
                  </h3>
                  <p className="text-slate-200 text-base leading-relaxed">
                    {project.longDescription || project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <h3 className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3 font-semibold">
                    Technologies Employed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3 py-1.5 rounded-lg bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                {project.keyFeatures && (
                  <div className="space-y-3">
                    <h3 className="font-mono text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      Key Highlights & Accomplishments
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="text-slate-300 text-xs sm:text-sm">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Metric Badge */}
                {project.metrics && (
                  <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/80 to-blue-950/80 border border-cyan-500/30 flex items-center gap-3">
                    <Activity className="w-5 h-5 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold block">
                        Impact & Performance Metric
                      </span>
                      <span className="text-sm font-bold text-slate-100">{project.metrics}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3 font-semibold">
                    Architectural Blueprint
                  </h3>
                  <p className="text-slate-300 text-sm mb-4">
                    Key engineering decisions, data flows, and infrastructure design patterns.
                  </p>
                  <div className="space-y-3">
                    {project.architecture?.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                        <div className="w-6 h-6 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400 font-mono text-xs flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </div>
                        <span className="text-slate-200 text-sm font-mono leading-relaxed">{item}</span>
                      </div>
                    )) || (
                      <p className="text-slate-400 text-sm font-mono">Standard full-stack client-server architecture.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan-400 flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>Live Playground Simulator</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500">Sandbox v1.0</span>
                </div>

                <div className="rounded-xl bg-slate-950 border border-cyan-500/20 p-6 space-y-4 font-mono text-xs text-slate-300 overflow-x-auto">
                  <div className="text-slate-500">// Simulating API handshake for {project.title}</div>
                  <div className="text-cyan-400">$ GET /api/v1/healthcheck</div>
                  <div className="text-emerald-400">HTTP/1.1 200 OK — 12ms</div>
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-slate-300">
                    <pre>{JSON.stringify({
                      status: "online",
                      project: project.title,
                      type: project.type,
                      stack: project.tech,
                      latency: "14ms",
                      activeSessions: 1420
                    }, null, 2)}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Action Links */}
          <div className="p-6 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-mono text-xs transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live App</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

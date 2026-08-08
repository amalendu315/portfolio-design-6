import React, { useState } from 'react';
import GeometricScene from '../components/GeometricScene';
import Navbar from '../components/Navbar';
import SectionManager from '../components/SectionManager';
import ProjectModal from '../components/ProjectModal';
import ResumeModal from '../components/ResumeModal';
import Footer from '../components/Footer';
import { Project } from '../types';

export default function Page() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Fixed 3D Geometric Glass Background */}
      <GeometricScene />

      {/* Main Navigation */}
      <Navbar onOpenResumeModal={() => setResumeOpen(true)} />

      {/* Scrolling HTML Content Overlay */}
      <SectionManager onSelectProject={(project) => setSelectedProject(project)} />

      {/* Footer */}
      <Footer />

      {/* Interactive Project Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Resume Viewer Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

import React from 'react';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import ExperienceEducation from './ExperienceEducation';
import ContactSection from './ContactSection';
import { Project } from '../types';

interface SectionManagerProps {
  onSelectProject: (project: Project) => void;
}

export default function SectionManager({ onSelectProject }: SectionManagerProps) {
  const handleExploreProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative z-10 space-y-8">
      <HeroSection
        onExploreProjects={handleExploreProjects}
        onContactClick={handleContactClick}
      />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection onSelectProject={onSelectProject} />
      <ExperienceEducation />
      <ContactSection />
    </main>
  );
}

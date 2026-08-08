import React from 'react';
import { Code2, Cpu, Database, Layers, Box, Terminal, Globe, Shield, Wrench, GitBranch, Server, Sparkles } from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "w-6 h-6" }: IconProps) {
  switch (name) {
    case 'TsIcon':
    case 'TypeScript':
      return (
        <div className={`flex items-center justify-center font-bold text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded px-1.5 py-1 ${className}`}>
          TS
        </div>
      );
    case 'ReactIcon':
    case 'React / Next.js':
      return (
        <svg className={`text-cyan-400 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'NodeIcon':
    case 'Node.js / Express':
      return (
        <Server className={`text-emerald-400 ${className}`} />
      );
    case 'DbIcon':
    case 'PostgreSQL / Prisma':
      return (
        <Database className={`text-sky-400 ${className}`} />
      );
    case 'ThreeIcon':
    case 'Three.js / RTF':
      return (
        <Box className={`text-purple-400 ${className}`} />
      );
    default:
      return <Code2 className={`text-cyan-400 ${className}`} />;
  }
}

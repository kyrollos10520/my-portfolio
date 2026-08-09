// src/sections/ProjectsSection.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { PROJECTS } from '../data/projectsData'
import { PERSONAL } from '../data/portfolioData'
import { BackToGridButton } from '../components/common/BackToGridButton'
import { SectionCharacter } from '../components/common/SectionCharacter'

const fadeUp = {
  hidden:  { opacity: 0, y: 16 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.1, ease: 'easeOut' } }),
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <div className="absolute inset-0 bg-[#080808]/95 backdrop-blur-md flex flex-col pointer-events-auto overflow-hidden">
      <SectionCharacter />
      {/* Top bar */}
      <div className="flex items-center justify-between px-10 py-5 border-b border-white/[0.05] shrink-0">
        <div>
          <p className="text-[9px] tracking-[0.4em] uppercase text-[#FF6B2B] mb-0.5">02 / Projects</p>
          <h2 className="text-3xl font-black uppercase text-white tracking-tight leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
            What I Build
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
            className="text-white/25 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">
            GitHub ↗
          </a>
          <BackToGridButton />
        </div>
      </div>

      {/* Project grid */}
      <div className="flex-1 overflow-y-auto px-10 py-8">
        <div className="grid grid-cols-2 gap-4 max-w-5xl">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i}
              onClick={() => setActiveProject(project)} />
          ))}
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      variants={fadeUp} custom={index} initial="hidden" animate="visible"
      className="group relative border border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.03] p-5 cursor-pointer transition-colors duration-200 overflow-hidden"
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)`, opacity: 0.6 }} />

      <div className="flex items-center justify-between mb-3">
        <span className="text-[9px] tracking-[0.3em] uppercase px-2 py-0.5 border"
          style={{ color: project.accentColor, borderColor: `${project.accentColor}35` }}>
          {project.tag}
        </span>
        {project.featured && (
          <motion.span className="text-[9px] tracking-[0.2em] uppercase text-white/20"
            animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2.5, repeat: Infinity }}>
            ◈ Featured
          </motion.span>
        )}
      </div>

      <h3 className="text-xl font-black uppercase text-white tracking-tight mb-0.5"
          style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
        {project.title}
      </h3>
      <p className="text-[10px] tracking-wider text-white/30 mb-3">{project.subtitle}</p>
      <p className="text-white/45 text-xs leading-relaxed mb-4 line-clamp-3">{project.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((tech) => (
          <span key={tech}
            className="text-[9px] tracking-[0.15em] uppercase text-white/25 bg-white/[0.04] px-2 py-0.5">
            {tech}
          </span>
        ))}
        {project.stack.length > 5 && (
          <span className="text-[9px] text-white/20 px-2 py-0.5">+{project.stack.length - 5}</span>
        )}
      </div>

      <p className="text-[10px] tracking-wider mt-3 flex items-center gap-1 group-hover:gap-2 transition-all"
        style={{ color: project.accentColor }}>
        View details →
      </p>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-2xl bg-[#0c0c0c] border border-white/[0.08] p-8 max-h-[80vh] overflow-y-auto"
        initial={{ scale: 0.92, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)` }} />

        <button onClick={onClose}
          className="absolute top-4 right-4 text-white/25 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">
          CLOSE ×
        </button>

        <div className="mb-6">
          <span className="text-[9px] tracking-[0.3em] uppercase px-2 py-0.5 border mb-3 inline-block"
            style={{ color: project.accentColor, borderColor: `${project.accentColor}35` }}>
            {project.tag}
          </span>
          <h3 className="text-4xl font-black uppercase text-white tracking-tight leading-none mb-1"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
            {project.title}
          </h3>
          <p className="text-white/35 text-xs tracking-wider">{project.subtitle}</p>
        </div>

        <p className="text-white/55 text-sm leading-relaxed mb-6">{project.description}</p>

        <div className="mb-6">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/25 mb-3">Key Features</p>
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-white/50 text-sm">
                <span style={{ color: project.accentColor }} className="mt-0.5 shrink-0">›</span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/25 mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech}
                className="text-[10px] tracking-[0.15em] uppercase px-3 py-1 border border-white/10 text-white/45">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="text-[10px] tracking-[0.3em] uppercase border border-white/15 hover:border-white/40 text-white/40 hover:text-white px-4 py-2 transition-colors">
              GitHub ↗
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="text-[10px] tracking-[0.3em] uppercase border px-4 py-2 transition-colors"
              style={{ borderColor: `${project.accentColor}60`, color: project.accentColor }}>
              Live Site ↗
            </a>
          )}
          {!project.github && !project.live && (
            <p className="text-white/20 text-[10px] tracking-wider">Private / Training Project</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

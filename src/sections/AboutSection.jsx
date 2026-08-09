// src/sections/AboutSection.jsx
import { motion } from 'framer-motion'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { PERSONAL, EXPERIENCE, EDUCATION, SOFT_SKILLS, LANGUAGES } from '../data/portfolioData'
import { CVDownloadButton } from '../components/common/CVDownloadButton'
import { BackToGridButton } from '../components/common/BackToGridButton'
import { SectionCharacter } from '../components/common/SectionCharacter'

const fadeUp = {
  hidden:  { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
}

export function AboutSection() {
  return (
    <div className="absolute inset-0 bg-[#080808]/95 backdrop-blur-md flex flex-col pointer-events-auto overflow-hidden">
      <SectionCharacter />
      {/* Top bar */}
      <div className="flex items-center justify-between px-10 py-5 border-b border-white/[0.05] shrink-0">
        <div>
          <p className="text-[9px] tracking-[0.4em] uppercase text-[#00C8FF] mb-0.5">01 / About</p>
          <h2 className="text-3xl font-black uppercase text-white tracking-tight leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
            Who I Am
          </h2>
        </div>
        <BackToGridButton />
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-10 py-8 max-w-5xl">

          {/* Bio + quick stats */}
          <div className="grid grid-cols-3 gap-8 mb-12">
            <motion.div className="col-span-2" variants={fadeUp} custom={0} initial="hidden" animate="visible">
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Full-stack developer specializing in{' '}
                <span className="text-white">PHP, Laravel,</span> and modern JavaScript
                frameworks, with hands-on internship experience building scalable web
                applications and full-featured e-commerce systems.
              </p>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Proficient in <span className="text-white">secure backend development,
                RESTful API design,</span> and relational database architecture, with
                additional expertise in <span className="text-white">React, NestJS,</span>{' '}
                and <span className="text-white">Node.js.</span> Passionate about writing
                clean, production-ready code.
              </p>
              <CVDownloadButton variant="section" />
            </motion.div>

            <motion.div className="space-y-4" variants={fadeUp} custom={1} initial="hidden" animate="visible">
              <StatCard label="University"  value="Ain Shams"     sub="Cairo, Egypt"          />
              <StatCard label="GPA"         value="3.7 / 4.0"     sub="Computer & Info. Sci." />
              <StatCard label="Graduation"  value="2027"          sub="Class of"              />
              <StatCard label="Status"      value="Open"          sub="To internships"  color="#00FF9D" />
            </motion.div>
          </div>

          {/* Experience */}
          <motion.div variants={fadeUp} custom={2} initial="hidden" animate="visible" className="mb-12">
            <SectionLabel text="Experience" />
            <div className="space-y-6 mt-4">
              {EXPERIENCE.map((exp, i) => (
                <ExperienceCard key={exp.id} exp={exp} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div variants={fadeUp} custom={3} initial="hidden" animate="visible" className="mb-12">
            <SectionLabel text="Education" />
            <div className="mt-4 border border-white/[0.06] p-5 bg-white/[0.015]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white font-semibold text-sm">{EDUCATION.institution}</p>
                  <p className="text-white/50 text-xs mt-0.5">{EDUCATION.degree}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#00C8FF] text-xs tracking-wider">{EDUCATION.period}</p>
                  <p className="text-white/40 text-xs mt-0.5">GPA {EDUCATION.gpa}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Soft skills + Languages */}
          <div className="grid grid-cols-2 gap-8 mb-12">
            <motion.div variants={fadeUp} custom={4} initial="hidden" animate="visible">
              <SectionLabel text="Soft Skills" />
              <div className="flex flex-wrap gap-2 mt-4">
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill}
                    className="text-[10px] tracking-[0.2em] uppercase border border-white/10 text-white/40 px-3 py-1.5 hover:border-white/25 hover:text-white/60 transition-colors duration-200">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeUp} custom={5} initial="hidden" animate="visible">
              <SectionLabel text="Languages" />
              <div className="space-y-3 mt-4">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">{lang.name}</span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/30 border border-white/10 px-2 py-0.5">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contact links */}
          <motion.div variants={fadeUp} custom={6} initial="hidden" animate="visible"
            className="flex items-center gap-6 pt-6 border-t border-white/[0.05]">
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
              className="text-white/30 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">
              LinkedIn ↗
            </a>
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
              className="text-white/30 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">
              GitHub ↗
            </a>
            <a href={`mailto:${PERSONAL.email}`}
              className="text-white/30 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors">
              {PERSONAL.email}
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function SectionLabel({ text }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[9px] tracking-[0.4em] uppercase text-white/25">{text}</span>
      <div className="flex-1 h-px bg-white/[0.06]" />
    </div>
  )
}

function StatCard({ label, value, sub, color = '#00C8FF' }) {
  return (
    <div className="border border-white/[0.06] p-3 bg-white/[0.015]">
      <p className="text-[9px] tracking-[0.3em] uppercase text-white/25 mb-1">{label}</p>
      <p className="font-bold text-sm" style={{ color }}>{value}</p>
      <p className="text-white/30 text-[10px] mt-0.5">{sub}</p>
    </div>
  )
}

function ExperienceCard({ exp, index }) {
  return (
    <motion.div
      className="border border-white/[0.06] p-5 bg-white/[0.015] hover:bg-white/[0.025] transition-colors"
      variants={fadeUp} custom={index * 0.5} initial="hidden" animate="visible"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-[9px] tracking-[0.25em] uppercase px-2 py-0.5 border inline-block mb-1"
            style={{ color: exp.accentColor, borderColor: `${exp.accentColor}40` }}>
            {exp.type}
          </span>
          <p className="text-white font-semibold text-sm mt-1">{exp.role}</p>
          <p style={{ color: exp.accentColor }} className="text-xs tracking-wide mt-0.5">{exp.company}</p>
        </div>
        <p className="text-white/25 text-[10px] tracking-wider shrink-0">{exp.period}</p>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {exp.stack.map((tech) => (
          <span key={tech}
            className="text-[9px] tracking-[0.15em] uppercase text-white/30 bg-white/[0.04] px-2 py-0.5">
            {tech}
          </span>
        ))}
      </div>
      <ul className="space-y-1">
        {exp.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-white/45 text-xs leading-relaxed">
            <span style={{ color: exp.accentColor }} className="mt-0.5 shrink-0">›</span>
            {h}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

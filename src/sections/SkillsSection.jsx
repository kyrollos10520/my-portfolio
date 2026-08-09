// src/sections/SkillsSection.jsx
import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { SKILL_GROUPS } from '../data/skillsData'
import { BackToGridButton } from '../components/common/BackToGridButton'
import { SectionCharacter } from '../components/common/SectionCharacter'

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState('frontend')
  const currentGroup = SKILL_GROUPS.find((g) => g.id === activeGroup) ?? SKILL_GROUPS[0]

  return (
    <div className="absolute inset-0 bg-[#080808]/95 backdrop-blur-md flex flex-col pointer-events-auto overflow-hidden">
      <SectionCharacter />
      {/* Top bar */}
      <div className="flex items-center justify-between px-10 py-5 border-b border-white/[0.05] shrink-0">
        <div>
          <p className="text-[9px] tracking-[0.4em] uppercase text-[#B070FF] mb-0.5">03 / Skills</p>
          <h2 className="text-3xl font-black uppercase text-white tracking-tight leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
            My Stack
          </h2>
        </div>
        <BackToGridButton />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: group tabs */}
        <div className="w-48 shrink-0 border-r border-white/[0.05] py-8 px-4 flex flex-col gap-1">
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              onClick={() => setActiveGroup(group.id)}
              className="relative text-left px-4 py-3 text-[10px] tracking-[0.3em] uppercase transition-all duration-200 overflow-hidden"
              style={{ color: activeGroup === group.id ? group.color : 'rgba(255,255,255,0.25)' }}
            >
              {activeGroup === group.id && (
                <motion.div
                  className="absolute inset-0"
                  layoutId="activeGroupBg"
                  style={{ background: `${group.color}08`, borderLeft: `2px solid ${group.color}` }}
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="relative">{group.label}</span>
            </button>
          ))}

          <div className="mt-auto pt-6 px-4 border-t border-white/[0.05]">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/20 mb-1">Total</p>
            <p className="text-white text-lg font-bold">
              {SKILL_GROUPS.reduce((acc, g) => acc + g.skills.length, 0)}
            </p>
            <p className="text-white/25 text-[9px] tracking-wider">Technologies</p>
          </div>
        </div>

        {/* Right: skill bars */}
        <div className="flex-1 overflow-y-auto px-10 py-8">
          <motion.div
            key={activeGroup}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-2xl font-black uppercase tracking-tight"
                  style={{ color: currentGroup.color, fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}>
                {currentGroup.label}
              </h3>
              <span className="text-white/20 text-[10px] tracking-wider">
                {currentGroup.skills.length} technologies
              </span>
            </div>

            <div className="space-y-4 max-w-xl">
              {currentGroup.skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} color={currentGroup.color} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function SkillBar({ skill, color, index }) {
  const barRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.1 }
    )
    if (barRef.current) observer.observe(barRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      ref={barRef}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-white/70 text-sm">{skill.name}</span>
        <span className="text-[10px] tabular-nums font-medium" style={{ color }}>{skill.level}%</span>
      </div>
      <div className="h-[3px] bg-white/[0.06] relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
          initial={{ width: '0%' }}
          animate={{ width: inView ? `${skill.level}%` : '0%' }}
          transition={{ duration: 0.9, delay: index * 0.07 + 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="absolute top-0 bottom-0 w-3 rounded-full"
          style={{ background: color, filter: `blur(4px)`, opacity: 0.6 }}
          initial={{ left: '0%' }}
          animate={{ left: inView ? `${skill.level - 2}%` : '0%' }}
          transition={{ duration: 0.9, delay: index * 0.07 + 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  )
}

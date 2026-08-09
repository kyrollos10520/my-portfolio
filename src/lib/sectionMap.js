export const SECTIONS = [
  { id: 'about',    label: 'About',    sublabel: 'Who I Am',     position: 'top-left',     gridArea: 'tl', icon: '◈', accentColor: '#00C8FF', description: 'Background, skills, experience', targetX: -0.45, targetY:  0.28 },
  { id: 'projects', label: 'Projects', sublabel: 'What I Build', position: 'top-right',    gridArea: 'tr', icon: '◇', accentColor: '#FF6B2B', description: 'Full-stack apps and experiments',  targetX:  0.45, targetY:  0.28 },
  { id: 'skills',   label: 'Skills',   sublabel: 'My Stack',     position: 'bottom-left',  gridArea: 'bl', icon: '◉', accentColor: '#B070FF', description: 'Technologies, tools, capabilities', targetX: -0.45, targetY: -0.28 },
  { id: 'contact',  label: 'Contact',  sublabel: 'Reach Out',    position: 'bottom-right', gridArea: 'br', icon: '◎', accentColor: '#00FF9D', description: 'Send a message or connect',         targetX:  0.45, targetY: -0.28 },
]

export const SECTION_MAP = Object.fromEntries(SECTIONS.map((s) => [s.id, s]))
export const SHOT_STAGGER_MS = 380
export const PROJECTILE_DURATION_MS = 420

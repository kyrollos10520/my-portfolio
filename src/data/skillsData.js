export const SKILL_GROUPS = [
  {
    id: 'frontend', label: 'Frontend', color: '#00C8FF',
    skills: [
      { name: 'React.js', level: 92 }, { name: 'Next.js', level: 80 }, { name: 'Redux', level: 85 },
      { name: 'TypeScript', level: 80 }, { name: 'TanStack Query', level: 78 },
      { name: 'Tailwind CSS', level: 90 }, { name: 'JavaScript ES6+', level: 90 },
      { name: 'HTML5 / CSS3', level: 95 }, { name: 'Bootstrap', level: 82 }, { name: 'Zod', level: 75 },
    ],
  },
  {
    id: 'backend', label: 'Backend', color: '#FF6B2B',
    skills: [
      { name: 'PHP', level: 88 }, { name: 'Laravel', level: 85 }, { name: 'Node.js', level: 83 },
      { name: 'NestJS', level: 80 }, { name: 'Express.js', level: 85 }, { name: 'RESTful APIs', level: 90 },
    ],
  },
  {
    id: 'database', label: 'Database', color: '#B070FF',
    skills: [
      { name: 'MySQL', level: 88 }, { name: 'PostgreSQL', level: 78 },
      { name: 'MongoDB', level: 80 }, { name: 'NoSQL', level: 75 },
    ],
  },
  {
    id: 'foundations', label: 'Foundations & Tools', color: '#00FF9D',
    skills: [
      { name: 'Git / GitHub', level: 90 }, { name: 'Data Structures', level: 82 },
      { name: 'Algorithms', level: 80 }, { name: 'OOP', level: 88 }, { name: 'MVC Architecture', level: 85 },
    ],
  },
]

export const ALL_SKILLS = SKILL_GROUPS.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.id, color: g.color })))

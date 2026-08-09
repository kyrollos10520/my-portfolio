export const PERSONAL = {
  name:       'Kyrollos Karam',
  handle:     'KK',
  role:       'Full-Stack Developer',
  tagline:    'Building scalable systems. Shipping clean code. Standing out.',
  bio:        'Full-stack developer specializing in PHP, Laravel, and modern JavaScript frameworks, with hands-on experience building scalable web applications and full-featured e-commerce systems. Proficient in secure backend development, RESTful API design, and relational database architecture, with additional expertise in React, NestJS, and Node.js.',
  location:   'Cairo, Egypt',
  phone:      '01278558381',
  email:      'kyrolloskaram504@gmail.com',
  github:     'https://github.com/kyrollos10520',
  linkedin:   'https://linkedin.com/in/kyrillos-karam-haleem',
  cvPath:     `${import.meta.env.BASE_URL}assets/Kyrollos_Karam_full-stack_developer.pdf`,
  cvFileName: 'Kyrollos_Karam_CV.pdf',
}

export const EDUCATION = {
  institution: 'Ain Shams University',
  degree:      'B.Sc. Computer & Information Science',
  period:      '2023 – 2027',
  gpa:         '3.7 / 4.0',
  location:    'Cairo, Egypt',
}

export const EXPERIENCE = [
  {
    id: 'energetic', company: 'Energetic Present', role: 'Full-Stack Developer Intern',
    period: '3 months', type: 'Internship', accentColor: '#FF6B2B',
    stack: ['React', 'NestJS', 'Redux'],
    highlights: [
      'Building a renewable energy platform using React, NestJS, and Redux.',
      'Developed a Solar Pricing Engine handling location, bills, and system type.',
      'Implemented Egyptian electricity pricing tier logic.',
      'Calculated solar system size using PSH and efficiency formulas.',
      'Designed component-level handling for panels, inverters, cables.',
      'Contributed to cost estimation and ROI calculation modules.',
    ],
  },
  {
    id: 'foodics', company: 'Foodics Folks', role: 'Frontend Developer Intern',
    period: '1 month', type: 'Internship', accentColor: '#00C8FF',
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Developed and maintained frontend features for real-world, production-level projects.',
      'Collaborated with developers and cross-functional teams in an Agile-driven workflow.',
      'Partnered directly with Foodics client SNO Gelato for two weeks, supporting day-to-day operations.',
      'Gathered requirements through direct client communication.',
      'Strengthened client-facing, communication, and problem-solving skills in a fast-paced environment.',
    ],
  },
  {
    id: 'nti', company: 'NTI', role: 'E-Commerce Platform Developer',
    period: 'Training Project', type: 'Project', accentColor: '#B070FF',
    stack: ['PHP', 'Laravel', 'MySQL'],
    highlights: [
      'Built a complete e-commerce platform with product management, cart, and payments.',
      'Developed secure RESTful APIs with full authentication.',
      'Designed and optimized MySQL databases for performance.',
      'Applied MVC architecture throughout.',
    ],
  },
]

export const SOFT_SKILLS = ['Problem Solving', 'Critical Thinking', 'Self-Learning', 'Teamwork', 'Attention to Detail', 'Adaptability', 'Time Management', 'Communication']
export const LANGUAGES   = [{ name: 'Arabic', level: 'Native' }, { name: 'English', level: 'Very Good' }]

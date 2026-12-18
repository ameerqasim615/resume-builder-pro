export interface Experience { id: string; role: string; company: string; location: string; start: string; end: string; bullets: string }
export interface Education { id: string; degree: string; school: string; location: string; start: string; end: string; details: string }
export interface Project { id: string; name: string; tech: string; link: string; bullets: string }
export type SectionKey = 'summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages'
export interface ResumeData {
  name: string; title: string; email: string; phone: string; location: string;
  website: string; linkedin: string; github: string; summary: string;
  experience: Experience[]; education: Education[]; projects: Project[];
  skills: string; certifications: string; languages: string;
  template: string; color: string; font: string; sectionOrder: SectionKey[];
}
export const uid = () => Math.random().toString(36).slice(2, 9)
export const emptyResume: ResumeData = {
  name: '', title: '', email: '', phone: '', location: '', website: '', linkedin: '', github: '',
  summary: '', experience: [{ id: uid(), role: '', company: '', location: '', start: '', end: '', bullets: '' }],
  education: [{ id: uid(), degree: '', school: '', location: '', start: '', end: '', details: '' }],
  projects: [{ id: uid(), name: '', tech: '', link: '', bullets: '' }],
  skills: '', certifications: '', languages: '',
  template: 'ats', color: '#1e3a5f', font: 'Inter',
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages'],
}
export const sampleResume: ResumeData = {
  ...emptyResume,
  name: 'Ameer Qasim', title: 'Full-Stack Web Developer',
  email: 'ameerqasim115@gmail.com', phone: '+92 300 0000000', location: 'Pakistan',
  website: 'ameer-qasim-portfolio.pages.dev', linkedin: 'linkedin.com/in/ameer-qasim-67b64a423', github: 'github.com/ameerqasim615',
  summary: 'Full-stack web developer skilled in React, TypeScript, Node.js and Cloudflare. Built and deployed 15+ live full-stack applications with authentication, dashboards, databases and REST APIs. Also experienced in n8n AI automation, Meta/TikTok advertising and Canva design.',
  experience: [{ id: uid(), role: 'Web Developer', company: 'Appverse Technologies', location: 'Pakistan', start: 'Oct 2026', end: 'Present',
    bullets: 'Developed responsive full-stack web applications using React, TypeScript and REST APIs\nBuilt admin dashboards with CRUD, search, filtering and role-based access\nImproved page performance and mobile usability across production websites' }],
  education: [{ id: uid(), degree: 'Intermediate', school: 'Govt. Higher Secondary School Jabbori', location: 'Pakistan', start: '2024', end: '2026', details: 'Python Programming and Web Development training (DigiSkills); Python and AI Automation (CS Technologies, Rawalpindi).' }],
  projects: [
    { id: uid(), name: 'FileMaster Pro', tech: 'React, TypeScript, Cloudflare', link: '', bullets: 'Built an all-in-one file tools platform with PDF, image and document utilities' },
    { id: uid(), name: 'Keyhaven Estates', tech: 'React, Cloudflare Workers, D1', link: 'keyhaven-estates.pages.dev', bullets: 'Developed a real-estate platform with property search, favorites, inquiries and admin approval workflow' },
  ],
  skills: 'React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Node.js, Express, PHP, Python, REST APIs, MongoDB, MySQL, Cloudflare Workers, D1, Git, GitHub, n8n, AI Automation, Meta Ads, TikTok Ads, Canva, Figma',
  certifications: 'Python Programming — DigiSkills\nWeb Development — DigiSkills\nPython Programming and AI Automation — CS Technologies',
  languages: 'Urdu (Fluent), English (Intermediate)',
}

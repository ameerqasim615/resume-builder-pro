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
  name: 'Ali Khan', title: 'Marketing Executive',
  email: 'ali.khan@example.com', phone: '+92 300 1234567', location: 'Lahore, Pakistan',
  website: 'example.com', linkedin: 'linkedin.com/in/example', github: '',
  summary: 'Marketing executive with 3+ years of experience in social media campaigns, content planning and customer engagement. Managed campaigns for 20+ clients, increased audience engagement by 35% and delivered monthly performance reports with clear, measurable results for business growth and long-term customer relationships across digital channels.',
  experience: [{ id: uid(), role: 'Marketing Executive', company: 'ABC Company (Demo)', location: 'Lahore', start: 'Jan 2024', end: 'Present',
    bullets: 'Managed social media campaigns for 20+ clients\nIncreased audience engagement by 35% in six months\nCreated monthly reports and improved campaign performance' }],
  education: [{ id: uid(), degree: 'Bachelor of Business Administration', school: 'Example University', location: 'Pakistan', start: '2020', end: '2024', details: 'Focused on marketing, communication and business management.' }],
  projects: [
    { id: uid(), name: 'Social Media Campaign (Demo)', tech: 'Meta Ads, Canva, Excel', link: '', bullets: 'Planned and launched a campaign that reached 50,000+ people' },
  ],
  skills: 'Social Media Marketing, Content Writing, Meta Ads, Canva, Excel, Communication, Teamwork, Time Management, Market Research, Reporting',
  certifications: 'Digital Marketing Certificate — Example Institute',
  languages: 'Urdu (Fluent), English (Intermediate)',
}

import type { ResumeData } from './types'

export interface AtsCheck { label: string; ok: boolean; tip: string }
const ACTION_VERBS = ['built','developed','designed','created','led','managed','improved','increased','reduced','launched','implemented','delivered','automated','optimized','achieved','trained','analyzed','engineered','maintained','collaborated']

export function atsScore(d: ResumeData): { score: number; checks: AtsCheck[] } {
  const bullets = d.experience.flatMap(e => e.bullets.split('\n').filter(Boolean))
  const allText = [d.summary, d.skills, ...bullets].join(' ').toLowerCase()
  const verbCount = ACTION_VERBS.filter(v => allText.includes(v)).length
  const hasNumbers = /\d+%|\d+\+|\$\d|\d+ (users|clients|projects|websites|apps)/i.test(allText)
  const checks: AtsCheck[] = [
    { label: 'Full name added', ok: d.name.trim().length > 2, tip: 'Add your full name' },
    { label: 'Job title added', ok: d.title.trim().length > 2, tip: 'Add the job title you are applying for' },
    { label: 'Email is valid', ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email), tip: 'Add a professional email' },
    { label: 'Phone number added', ok: d.phone.replace(/\D/g, '').length >= 10, tip: 'Add phone with country code' },
    { label: 'Location added', ok: !!d.location.trim(), tip: 'Add city / country' },
    { label: 'LinkedIn or portfolio link', ok: !!(d.linkedin.trim() || d.website.trim() || d.github.trim()), tip: 'Add LinkedIn, GitHub or portfolio' },
    { label: 'Professional summary (40+ words)', ok: d.summary.trim().split(/\s+/).filter(Boolean).length >= 40, tip: 'Write a 3-4 line summary with your top skills' },
    { label: 'Work experience added', ok: d.experience.some(e => e.role.trim() && e.company.trim()), tip: 'Add at least one job with role and company' },
    { label: 'Experience bullet points (3+)', ok: bullets.length >= 3, tip: 'Add 3+ bullet points per job' },
    { label: 'Action verbs used (3+)', ok: verbCount >= 3, tip: 'Start bullets with Built, Developed, Improved...' },
    { label: 'Measurable results (numbers)', ok: hasNumbers, tip: 'Add numbers: 15+ projects, 30% faster...' },
    { label: 'Education added', ok: d.education.some(e => e.degree.trim() && e.school.trim()), tip: 'Add degree and institution' },
    { label: 'Skills list (8+ skills)', ok: d.skills.split(',').filter(s => s.trim()).length >= 8, tip: 'List 8+ relevant skills, comma separated' },
    { label: 'Projects added', ok: d.projects.some(p => p.name.trim()), tip: 'Add 1-2 projects with tech used' },
    { label: 'Dates on experience', ok: d.experience.some(e => e.start.trim()), tip: 'Add start/end dates' },
  ]
  const passed = checks.filter(c => c.ok).length
  return { score: Math.round((passed / checks.length) * 100), checks }
}

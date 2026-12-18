import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx'
import type { ResumeData } from './types'

export async function downloadDocx(d: ResumeData) {
  const contact = [d.email, d.phone, d.location, d.website, d.linkedin, d.github].filter(Boolean).join(' | ')
  const h = (t: string) => new Paragraph({ text: t.toUpperCase(), heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 80 } })
  const p = (t: string, bold = false) => new Paragraph({ children: [new TextRun({ text: t, bold })], spacing: { after: 60 } })
  const bullet = (t: string) => new Paragraph({ text: t, bullet: { level: 0 }, spacing: { after: 40 } })
  const children: Paragraph[] = [
    new Paragraph({ children: [new TextRun({ text: d.name || 'Your Name', bold: true, size: 36 })], alignment: AlignmentType.CENTER }),
    new Paragraph({ children: [new TextRun({ text: d.title, size: 24 })], alignment: AlignmentType.CENTER }),
    new Paragraph({ children: [new TextRun({ text: contact, size: 19 })], alignment: AlignmentType.CENTER, spacing: { after: 160 } }),
  ]
  for (const key of d.sectionOrder) {
    if (key === 'summary' && d.summary.trim()) children.push(h('Professional Summary'), p(d.summary))
    if (key === 'experience' && d.experience.some(e => e.role || e.company)) {
      children.push(h('Work Experience'))
      for (const e of d.experience) {
        if (!e.role && !e.company) continue
        children.push(p(`${e.role} — ${e.company}${e.location ? ', ' + e.location : ''} (${e.start} – ${e.end})`, true))
        e.bullets.split('\n').filter(Boolean).forEach(b => children.push(bullet(b)))
      }
    }
    if (key === 'education' && d.education.some(e => e.degree || e.school)) {
      children.push(h('Education'))
      for (const e of d.education) {
        if (!e.degree && !e.school) continue
        children.push(p(`${e.degree} — ${e.school} (${e.start} – ${e.end})`, true))
        if (e.details.trim()) children.push(p(e.details))
      }
    }
    if (key === 'skills' && d.skills.trim()) children.push(h('Skills'), p(d.skills))
    if (key === 'projects' && d.projects.some(x => x.name)) {
      children.push(h('Projects'))
      for (const x of d.projects) {
        if (!x.name) continue
        children.push(p(`${x.name}${x.tech ? ' (' + x.tech + ')' : ''}${x.link ? ' — ' + x.link : ''}`, true))
        x.bullets.split('\n').filter(Boolean).forEach(b => children.push(bullet(b)))
      }
    }
    if (key === 'certifications' && d.certifications.trim()) {
      children.push(h('Certifications'))
      d.certifications.split('\n').filter(Boolean).forEach(c => children.push(bullet(c)))
    }
    if (key === 'languages' && d.languages.trim()) children.push(h('Languages'), p(d.languages))
  }
  const doc = new Document({ sections: [{ children }] })
  const blob = await Packer.toBlob(doc)
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `${(d.name || 'resume').replace(/\s+/g, '-')}-Resume.docx`
  a.click()
  URL.revokeObjectURL(a.href)
}

import type { ResumeData, SectionKey } from './types'

const TITLES: Record<SectionKey, string> = {
  summary: 'Professional Summary', experience: 'Work Experience', education: 'Education',
  skills: 'Skills', projects: 'Projects', certifications: 'Certifications', languages: 'Languages',
}

export default function ResumePreview({ d }: { d: ResumeData }) {
  const contact = [d.email, d.phone, d.location, d.website, d.linkedin, d.github].filter(Boolean)
  const modern = d.template === 'modern'
  const creative = d.template === 'creative'
  const minimal = d.template === 'minimal'
  const accent = d.color

  const sectionBody = (key: SectionKey) => {
    switch (key) {
      case 'summary': return d.summary.trim() ? <p>{d.summary}</p> : null
      case 'experience': {
        const items = d.experience.filter(e => e.role || e.company)
        if (!items.length) return null
        return items.map(e => (
          <div key={e.id} className="mb-3">
            <div className="flex flex-wrap justify-between gap-x-3">
              <p className="font-bold">{e.role}{e.company ? ` — ${e.company}` : ''}</p>
              <p className="text-[11px] text-slate-500">{e.start}{e.end ? ` – ${e.end}` : ''}</p>
            </div>
            {e.location && <p className="text-[11px] text-slate-500">{e.location}</p>}
            <ul className="list-disc pl-4 mt-1 space-y-0.5">
              {e.bullets.split('\n').filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))
      }
      case 'education': {
        const items = d.education.filter(e => e.degree || e.school)
        if (!items.length) return null
        return items.map(e => (
          <div key={e.id} className="mb-2">
            <div className="flex flex-wrap justify-between gap-x-3">
              <p className="font-bold">{e.degree}{e.school ? ` — ${e.school}` : ''}</p>
              <p className="text-[11px] text-slate-500">{e.start}{e.end ? ` – ${e.end}` : ''}</p>
            </div>
            {e.details.trim() && <p>{e.details}</p>}
          </div>
        ))
      }
      case 'skills': {
        const list = d.skills.split(',').map(s => s.trim()).filter(Boolean)
        if (!list.length) return null
        return creative || modern
          ? <div className="flex flex-wrap gap-1.5">{list.map(s => (
              <span key={s} className="rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white" style={{ background: accent }}>{s}</span>
            ))}</div>
          : <p>{list.join(' • ')}</p>
      }
      case 'projects': {
        const items = d.projects.filter(p => p.name)
        if (!items.length) return null
        return items.map(p => (
          <div key={p.id} className="mb-2">
            <p className="font-bold">{p.name}{p.tech ? <span className="font-normal text-slate-500"> ({p.tech})</span> : null}
              {p.link ? <span className="font-normal" style={{ color: accent }}> — {p.link}</span> : null}</p>
            <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
              {p.bullets.split('\n').filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))
      }
      case 'certifications': {
        const list = d.certifications.split('\n').filter(Boolean)
        if (!list.length) return null
        return <ul className="list-disc pl-4 space-y-0.5">{list.map((c, i) => <li key={i}>{c}</li>)}</ul>
      }
      case 'languages': return d.languages.trim() ? <p>{d.languages}</p> : null
    }
  }

  const sections = d.sectionOrder.map(key => {
    const body = sectionBody(key)
    if (!body) return null
    return (
      <section key={key} className="mt-5">
        <h2 className={`text-[13px] font-extrabold uppercase tracking-widest ${minimal ? 'text-slate-800' : ''}`}
          style={minimal ? undefined : { color: accent, borderBottom: `2px solid ${accent}`, paddingBottom: 2 }}>
          {TITLES[key]}
        </h2>
        <div className="mt-2 text-[12.5px] leading-relaxed text-slate-800">{body}</div>
      </section>
    )
  })

  if (creative) {
    return (
      <div className="resume-sheet bg-white text-slate-900 shadow-2xl w-full min-h-[760px] rounded-[4px] overflow-hidden" style={{ fontFamily: d.font }}>
        <div className="p-6 sm:p-8 text-white" style={{ background: `linear-gradient(120deg, ${accent}, #0f172a)` }}>
          <h1 className="text-3xl sm:text-4xl font-extrabold break-words">{d.name || 'Your Name'}</h1>
          <p className="text-base sm:text-lg opacity-90 mt-1">{d.title || 'Your Job Title'}</p>
          <p className="text-[11px] sm:text-xs mt-3 break-words opacity-90">{contact.join('  •  ')}</p>
        </div>
        <div className="px-6 sm:px-8 pb-8">{sections}</div>
      </div>
    )
  }
  if (modern) {
    return (
      <div className="resume-sheet bg-white text-slate-900 shadow-2xl w-full min-h-[760px] rounded-[4px] overflow-hidden flex" style={{ fontFamily: d.font }}>
        <div className="w-2.5 shrink-0" style={{ background: accent }} />
        <div className="p-6 sm:p-8 flex-1 min-w-0">
          <h1 className="text-3xl sm:text-4xl font-extrabold break-words" style={{ color: accent }}>{d.name || 'Your Name'}</h1>
          <p className="text-base sm:text-lg text-slate-600 mt-1">{d.title || 'Your Job Title'}</p>
          <p className="text-[11px] sm:text-xs mt-2 break-words text-slate-500">{contact.join('  •  ')}</p>
          {sections}
        </div>
      </div>
    )
  }
  return (
    <div className="resume-sheet bg-white text-slate-900 shadow-2xl w-full min-h-[760px] rounded-[4px] p-6 sm:p-10" style={{ fontFamily: d.font }}>
      <div className={minimal ? 'text-left' : 'text-center'}>
        <h1 className="text-3xl sm:text-4xl font-extrabold break-words" style={minimal ? undefined : { color: accent }}>
          {d.name || 'Your Name'}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-1">{d.title || 'Your Job Title'}</p>
        <p className="text-[11px] sm:text-xs mt-2 break-words text-slate-500">{contact.join('  |  ')}</p>
      </div>
      {sections}
    </div>
  )
}

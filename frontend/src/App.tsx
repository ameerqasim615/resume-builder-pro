import { useEffect, useMemo, useRef, useState } from 'react'
import { FileText, Download, Eye, PencilLine, Sparkles, CheckCircle2, XCircle, Plus, Trash2, ChevronUp, ChevronDown, RotateCcw, Wand2, ShieldCheck, LayoutTemplate, Gauge, Save, Upload } from 'lucide-react'
import ResumePreview from './ResumePreview'
import { atsScore } from './ats'
import { downloadDocx } from './exportDocx'
import { emptyResume, sampleResume, uid, type ResumeData, type SectionKey } from './types'

const STEPS = ['Personal', 'Summary', 'Experience', 'Education', 'Skills', 'Projects', 'More', 'Design']
const TEMPLATES = [
  { id: 'ats', name: 'ATS Classic', desc: 'Best for job portals & ATS' },
  { id: 'modern', name: 'Modern Navy', desc: 'Clean with accent bar' },
  { id: 'creative', name: 'Creative Bold', desc: 'Gradient header, stands out' },
  { id: 'minimal', name: 'Minimal', desc: 'Simple & elegant' },
]
const COLORS = ['#1e3a5f', '#6d28d9', '#047857', '#b91c1c', '#0f766e', '#1d4ed8', '#111827', '#c2410c']
const FONTS = ['Inter', 'Georgia', 'Arial', 'Verdana', 'Trebuchet MS']
const SECTION_LABELS: Record<SectionKey, string> = {
  summary: 'Summary', experience: 'Experience', education: 'Education', skills: 'Skills',
  projects: 'Projects', certifications: 'Certifications', languages: 'Languages',
}

const inputCls = 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-200 min-h-[44px]'
const labelCls = 'block text-[13px] font-semibold text-slate-700 mb-1.5'

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <div className="min-w-0"><label className={labelCls}>{label}</label><input className={inputCls} {...props} /></div>
}
function Area({ label, rows = 4, ...props }: { label: string; rows?: number } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <div className="min-w-0"><label className={labelCls}>{label}</label><textarea rows={rows} className={inputCls + ' resize-y'} {...props} /></div>
}

export default function App() {
  const [view, setView] = useState<'home' | 'builder'>('home')
  const [tab, setTab] = useState<'edit' | 'preview'>('edit')
  const [step, setStep] = useState(0)
  const [d, setD] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem('resume-builder-draft')
      if (saved) return { ...emptyResume, ...JSON.parse(saved) }
    } catch { /* ignore */ }
    return sampleResume
  })
  const [savedAt, setSavedAt] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const ats = useMemo(() => atsScore(d), [d])

  useEffect(() => {
    const t = setTimeout(() => {
      localStorage.setItem('resume-builder-draft', JSON.stringify(d))
      setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    }, 600)
    return () => clearTimeout(t)
  }, [d])

  const set = (patch: Partial<ResumeData>) => setD(prev => ({ ...prev, ...patch }))
  const moveSection = (i: number, dir: -1 | 1) => {
    const order = [...d.sectionOrder]
    const j = i + dir
    if (j < 0 || j >= order.length) return
    ;[order[i], order[j]] = [order[j], order[i]]
    set({ sectionOrder: order })
  }
  const exportJson = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }))
    a.download = 'my-resume-data.json'; a.click(); URL.revokeObjectURL(a.href)
  }
  const importJson = (f: File) => {
    f.text().then(t => { try { setD({ ...emptyResume, ...JSON.parse(t) }) } catch { alert('Invalid resume file') } })
  }

  const stepContent = () => {
    switch (step) {
      case 0: return (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name *" value={d.name} onChange={e => set({ name: e.target.value })} placeholder="e.g. Ameer Qasim" />
          <Field label="Job Title *" value={d.title} onChange={e => set({ title: e.target.value })} placeholder="e.g. Full-Stack Web Developer" />
          <Field label="Email *" type="email" value={d.email} onChange={e => set({ email: e.target.value })} placeholder="you@email.com" />
          <Field label="Phone *" type="tel" value={d.phone} onChange={e => set({ phone: e.target.value })} placeholder="+92 300 0000000" />
          <Field label="Location" value={d.location} onChange={e => set({ location: e.target.value })} placeholder="City, Country" />
          <Field label="Website / Portfolio" value={d.website} onChange={e => set({ website: e.target.value })} placeholder="yourportfolio.com" />
          <Field label="LinkedIn" value={d.linkedin} onChange={e => set({ linkedin: e.target.value })} placeholder="linkedin.com/in/you" />
          <Field label="GitHub" value={d.github} onChange={e => set({ github: e.target.value })} placeholder="github.com/you" />
        </div>
      )
      case 1: return (
        <div className="grid gap-4">
          <Area label="Professional Summary" rows={6} value={d.summary} onChange={e => set({ summary: e.target.value })}
            placeholder="3-4 lines: who you are, top skills, biggest achievement with numbers..." />
          <p className="text-sm text-slate-500">Tip: 40+ words, job keywords aur numbers (15+ projects) ATS score barhate hain.</p>
          <button className="justify-self-start inline-flex items-center gap-2 rounded-xl bg-violet-100 text-violet-800 font-semibold px-4 py-2.5 min-h-[44px]"
            onClick={() => set({ summary: `${d.title || 'Professional'} with hands-on experience in ${d.skills.split(',').slice(0, 4).join(', ') || 'modern tools and technologies'}. Delivered quality work with strong attention to detail, clear communication and a focus on measurable results. Looking to contribute skills and grow with a professional team.` })}>
            <Wand2 size={17} /> Auto-write summary
          </button>
        </div>
      )
      case 2: return (
        <div className="grid gap-5">
          {d.experience.map((e, i) => (
            <div key={e.id} className="rounded-2xl border border-slate-200 p-4 grid gap-3 bg-slate-50">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-800">Job {i + 1}</p>
                <button aria-label="Remove job" className="p-2 text-red-600 min-h-[40px] min-w-[40px]"
                  onClick={() => set({ experience: d.experience.filter(x => x.id !== e.id) })}><Trash2 size={18} /></button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Job Title" value={e.role} placeholder="Web Developer"
                  onChange={ev => set({ experience: d.experience.map(x => x.id === e.id ? { ...x, role: ev.target.value } : x) })} />
                <Field label="Company" value={e.company} placeholder="Company name"
                  onChange={ev => set({ experience: d.experience.map(x => x.id === e.id ? { ...x, company: ev.target.value } : x) })} />
                <Field label="Location" value={e.location} placeholder="City"
                  onChange={ev => set({ experience: d.experience.map(x => x.id === e.id ? { ...x, location: ev.target.value } : x) })} />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Start" value={e.start} placeholder="Oct 2026"
                    onChange={ev => set({ experience: d.experience.map(x => x.id === e.id ? { ...x, start: ev.target.value } : x) })} />
                  <Field label="End" value={e.end} placeholder="Present"
                    onChange={ev => set({ experience: d.experience.map(x => x.id === e.id ? { ...x, end: ev.target.value } : x) })} />
                </div>
              </div>
              <Area label="Achievements (one per line)" rows={4} value={e.bullets}
                placeholder={'Built responsive websites with React\nImproved speed by 30%'}
                onChange={ev => set({ experience: d.experience.map(x => x.id === e.id ? { ...x, bullets: ev.target.value } : x) })} />
            </div>
          ))}
          <button className="inline-flex items-center gap-2 justify-self-start rounded-xl bg-slate-900 text-white font-semibold px-4 py-2.5 min-h-[44px]"
            onClick={() => set({ experience: [...d.experience, { id: uid(), role: '', company: '', location: '', start: '', end: '', bullets: '' }] })}>
            <Plus size={17} /> Add Job
          </button>
        </div>
      )
      case 3: return (
        <div className="grid gap-5">
          {d.education.map((e, i) => (
            <div key={e.id} className="rounded-2xl border border-slate-200 p-4 grid gap-3 bg-slate-50">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-800">Education {i + 1}</p>
                <button aria-label="Remove education" className="p-2 text-red-600 min-h-[40px] min-w-[40px]"
                  onClick={() => set({ education: d.education.filter(x => x.id !== e.id) })}><Trash2 size={18} /></button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Degree / Course" value={e.degree} placeholder="BS Computer Science"
                  onChange={ev => set({ education: d.education.map(x => x.id === e.id ? { ...x, degree: ev.target.value } : x) })} />
                <Field label="Institution" value={e.school} placeholder="University / School"
                  onChange={ev => set({ education: d.education.map(x => x.id === e.id ? { ...x, school: ev.target.value } : x) })} />
                <Field label="Start" value={e.start} placeholder="2022"
                  onChange={ev => set({ education: d.education.map(x => x.id === e.id ? { ...x, start: ev.target.value } : x) })} />
                <Field label="End" value={e.end} placeholder="2026"
                  onChange={ev => set({ education: d.education.map(x => x.id === e.id ? { ...x, end: ev.target.value } : x) })} />
              </div>
              <Area label="Details (optional)" rows={2} value={e.details}
                onChange={ev => set({ education: d.education.map(x => x.id === e.id ? { ...x, details: ev.target.value } : x) })} />
            </div>
          ))}
          <button className="inline-flex items-center gap-2 justify-self-start rounded-xl bg-slate-900 text-white font-semibold px-4 py-2.5 min-h-[44px]"
            onClick={() => set({ education: [...d.education, { id: uid(), degree: '', school: '', location: '', start: '', end: '', details: '' }] })}>
            <Plus size={17} /> Add Education
          </button>
        </div>
      )
      case 4: return (
        <div className="grid gap-4">
          <Area label="Skills (comma separated)" rows={5} value={d.skills} onChange={e => set({ skills: e.target.value })}
            placeholder="React, TypeScript, Node.js, Python, SQL, Git..." />
          <div className="flex flex-wrap gap-2">
            {['React','TypeScript','JavaScript','Python','Node.js','SQL','Excel','Canva','SEO','Communication','Teamwork','Problem Solving'].map(s => (
              <button key={s} className="rounded-full border border-violet-300 text-violet-800 px-3 py-1.5 text-sm font-medium min-h-[36px]"
                onClick={() => { if (!d.skills.toLowerCase().includes(s.toLowerCase())) set({ skills: d.skills ? `${d.skills}, ${s}` : s }) }}>
                + {s}
              </button>
            ))}
          </div>
        </div>
      )
      case 5: return (
        <div className="grid gap-5">
          {d.projects.map((p, i) => (
            <div key={p.id} className="rounded-2xl border border-slate-200 p-4 grid gap-3 bg-slate-50">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-800">Project {i + 1}</p>
                <button aria-label="Remove project" className="p-2 text-red-600 min-h-[40px] min-w-[40px]"
                  onClick={() => set({ projects: d.projects.filter(x => x.id !== p.id) })}><Trash2 size={18} /></button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Project Name" value={p.name} placeholder="E-commerce Website"
                  onChange={ev => set({ projects: d.projects.map(x => x.id === p.id ? { ...x, name: ev.target.value } : x) })} />
                <Field label="Tech Used" value={p.tech} placeholder="React, Node.js"
                  onChange={ev => set({ projects: d.projects.map(x => x.id === p.id ? { ...x, tech: ev.target.value } : x) })} />
                <Field label="Live Link (optional)" value={p.link} placeholder="project.com"
                  onChange={ev => set({ projects: d.projects.map(x => x.id === p.id ? { ...x, link: ev.target.value } : x) })} />
              </div>
              <Area label="What you built (one per line)" rows={3} value={p.bullets}
                onChange={ev => set({ projects: d.projects.map(x => x.id === p.id ? { ...x, bullets: ev.target.value } : x) })} />
            </div>
          ))}
          <button className="inline-flex items-center gap-2 justify-self-start rounded-xl bg-slate-900 text-white font-semibold px-4 py-2.5 min-h-[44px]"
            onClick={() => set({ projects: [...d.projects, { id: uid(), name: '', tech: '', link: '', bullets: '' }] })}>
            <Plus size={17} /> Add Project
          </button>
        </div>
      )
      case 6: return (
        <div className="grid gap-4">
          <Area label="Certifications (one per line)" rows={4} value={d.certifications} onChange={e => set({ certifications: e.target.value })}
            placeholder={'Python Programming — DigiSkills\nGoogle Digital Marketing'} />
          <Field label="Languages" value={d.languages} onChange={e => set({ languages: e.target.value })}
            placeholder="Urdu (Fluent), English (Intermediate)" />
        </div>
      )
      default: return (
        <div className="grid gap-6">
          <div>
            <p className={labelCls}>Template</p>
            <div className="grid grid-cols-2 gap-3">
              {TEMPLATES.map(t => (
                <button key={t.id} onClick={() => set({ template: t.id })}
                  className={`text-left rounded-2xl border-2 p-3.5 min-h-[64px] ${d.template === t.id ? 'border-violet-600 bg-violet-50' : 'border-slate-200 bg-white'}`}>
                  <p className="font-bold text-slate-900 text-[15px]">{t.name}</p>
                  <p className="text-[12px] text-slate-500 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className={labelCls}>Accent Color</p>
            <div className="flex flex-wrap gap-2.5">
              {COLORS.map(c => (
                <button key={c} aria-label={`Color ${c}`} onClick={() => set({ color: c })}
                  className={`w-11 h-11 rounded-full ${d.color === c ? 'ring-4 ring-violet-300' : ''}`} style={{ background: c }} />
              ))}
              <input type="color" value={d.color} onChange={e => set({ color: e.target.value })}
                className="w-11 h-11 rounded-full cursor-pointer" aria-label="Custom color" />
            </div>
          </div>
          <div>
            <p className={labelCls}>Font</p>
            <div className="flex flex-wrap gap-2">
              {FONTS.map(f => (
                <button key={f} onClick={() => set({ font: f })} style={{ fontFamily: f }}
                  className={`rounded-xl border px-4 py-2.5 min-h-[44px] font-medium ${d.font === f ? 'border-violet-600 bg-violet-50 text-violet-800' : 'border-slate-300 text-slate-700'}`}>{f}</button>
              ))}
            </div>
          </div>
          <div>
            <p className={labelCls}>Section Order (up / down)</p>
            <div className="grid gap-2">
              {d.sectionOrder.map((key, i) => (
                <div key={key} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-2 bg-white">
                  <span className="font-medium text-slate-800">{SECTION_LABELS[key]}</span>
                  <span className="flex gap-1">
                    <button aria-label="Move up" className="p-2 min-h-[40px] min-w-[40px] text-slate-600" onClick={() => moveSection(i, -1)}><ChevronUp size={18} /></button>
                    <button aria-label="Move down" className="p-2 min-h-[40px] min-w-[40px] text-slate-600" onClick={() => moveSection(i, 1)}><ChevronDown size={18} /></button>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }
  }

  const atsPanel = (
    <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex items-center gap-4">
        <div className="relative w-[72px] h-[72px] shrink-0">
          <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90">
            <circle cx="36" cy="36" r="31" fill="none" stroke="#e2e8f0" strokeWidth="8" />
            <circle cx="36" cy="36" r="31" fill="none" strokeWidth="8" strokeLinecap="round"
              stroke={ats.score >= 80 ? '#059669' : ats.score >= 55 ? '#d97706' : '#dc2626'}
              strokeDasharray={`${(ats.score / 100) * 195} 195`} />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-extrabold text-lg text-slate-900">{ats.score}</span>
        </div>
        <div className="min-w-0">
          <p className="font-extrabold text-slate-900 flex items-center gap-1.5"><Gauge size={18} /> ATS Score</p>
          <p className="text-sm text-slate-500">{ats.score >= 80 ? 'Excellent — ready to apply!' : ats.score >= 55 ? 'Good — thori aur behtari karein' : 'Neeche wali cheezein poori karein'}</p>
        </div>
      </div>
      <ul className="mt-4 grid gap-1.5">
        {ats.checks.map(c => (
          <li key={c.label} className="flex items-start gap-2 text-[13.5px]">
            {c.ok ? <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" /> : <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />}
            <span className={c.ok ? 'text-slate-600' : 'text-slate-800 font-medium'}>{c.ok ? c.label : c.tip}</span>
          </li>
        ))}
      </ul>
    </div>
  )

  const downloadBar = (
    <div className="grid grid-cols-2 gap-3">
      <button onClick={() => window.print()}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-700 text-white font-bold px-4 py-3.5 min-h-[52px] shadow-lg shadow-violet-200">
        <Download size={19} /> PDF Download
      </button>
      <button onClick={() => downloadDocx(d)}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 text-white font-bold px-4 py-3.5 min-h-[52px]">
        <FileText size={19} /> Word (.docx)
      </button>
    </div>
  )

  if (view === 'home') {
    return (
      <div className="min-h-screen bg-[#f6f7fb] text-slate-900 overflow-x-hidden">
        <header className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-3">
          <p className="font-extrabold text-lg sm:text-xl flex items-center gap-2"><span className="grid place-items-center w-9 h-9 rounded-xl bg-violet-700 text-white"><FileText size={19} /></span> ResumeBuilder <span className="text-violet-700">Pro</span></p>
          <button onClick={() => setView('builder')} className="rounded-xl bg-slate-900 text-white font-semibold px-4 py-2.5 min-h-[44px]">Start Free</button>
        </header>
        <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <section className="text-center pt-8 sm:pt-14 pb-10">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 text-violet-800 font-semibold text-[13px] px-3.5 py-1.5"><Sparkles size={15} /> 100% Free • No Sign-up</p>
            <h1 className="mt-5 text-4xl sm:text-6xl font-extrabold leading-[1.08] tracking-tight">
              Professional Resume,<br /><span className="text-violet-700">Minutes Mein Tayyar</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Apni detail asaan form mein bharein, live preview dekhein, ATS score check karein
              aur professional PDF download karein — bilkul free.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center px-2">
              <button onClick={() => setView('builder')} className="rounded-2xl bg-violet-700 text-white font-bold px-7 py-4 min-h-[56px] text-base shadow-xl shadow-violet-200">Resume Banana Shuru Karein</button>
              <button onClick={() => { setD(sampleResume); setView('builder'); setTab('preview') }} className="rounded-2xl bg-white border border-slate-300 font-bold px-7 py-4 min-h-[56px] text-base">Sample Resume Dekhein</button>
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: LayoutTemplate, title: '4 Pro Templates', text: 'ATS Classic, Modern, Creative aur Minimal — color aur font apni marzi se.' },
              { icon: Gauge, title: 'ATS Score Checker', text: 'Live score aur checklist batata hai kya missing hai, taake resume shortlist ho.' },
              { icon: ShieldCheck, title: 'Private & Free', text: 'Data sirf aap ke browser mein save hota hai. PDF aur Word dono download.' },
            ].map(f => (
              <div key={f.title} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <f.icon className="text-violet-700" size={28} />
                <h2 className="font-extrabold text-lg mt-3">{f.title}</h2>
                <p className="text-slate-600 text-[15px] mt-1.5 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </section>

          <section className="mt-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center">Live Preview — Aisa Resume Banega</h2>
            <div className="mt-6 max-w-[820px] mx-auto rounded-3xl bg-slate-200/70 p-3 sm:p-6">
              <ResumePreview d={sampleResume} />
            </div>
          </section>

          <section className="mt-12 grid gap-4 sm:grid-cols-3 text-center">
            {[['1', 'Detail Bharein', 'Asaan step-by-step form, mobile par bhi'], ['2', 'Design Chunein', 'Template, color, font — live preview'], ['3', 'Download Karein', 'ATS-friendly PDF ya Word file']].map(([n, t, s]) => (
              <div key={n} className="rounded-3xl bg-slate-900 text-white p-6">
                <p className="text-3xl font-extrabold text-violet-400">{n}</p>
                <p className="font-bold mt-2">{t}</p><p className="text-slate-300 text-sm mt-1">{s}</p>
              </div>
            ))}
          </section>
        </main>
        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 px-4">
          ResumeBuilder Pro — Free ATS-friendly resume maker. Aap ka data aap ke browser mein hi rehta hai.
        </footer>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#eef0f6] text-slate-900 overflow-x-hidden">
      <header className="no-print sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2">
          <button onClick={() => setView('home')} className="font-extrabold flex items-center gap-2 min-h-[44px] text-[15px] sm:text-lg">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-violet-700 text-white shrink-0"><FileText size={17} /></span>
            <span className="hidden xs:inline sm:inline">ResumeBuilder <span className="text-violet-700">Pro</span></span>
          </button>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-slate-500"><Save size={15} /> Draft auto-saved {savedAt}</span>
          <div className="flex gap-2">
            <button onClick={() => downloadDocx(d)} className="rounded-xl border border-slate-300 font-semibold px-3 sm:px-4 py-2.5 min-h-[44px] text-sm sm:text-[15px]">Word</button>
            <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-700 text-white font-bold px-3 sm:px-5 py-2.5 min-h-[44px] text-sm sm:text-[15px]">
              <Download size={17} /> PDF
            </button>
          </div>
        </div>
        <div className="lg:hidden max-w-7xl mx-auto px-3 pb-3 grid grid-cols-2 gap-2">
          <button onClick={() => setTab('edit')} className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold py-3 min-h-[48px] ${tab === 'edit' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}><PencilLine size={17} /> Edit</button>
          <button onClick={() => setTab('preview')} className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold py-3 min-h-[48px] ${tab === 'preview' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}><Eye size={17} /> Preview • ATS {ats.score}</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
        <section className={`no-print grid gap-5 min-w-0 ${tab === 'preview' ? 'hidden lg:grid' : ''}`}>
          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1" role="tablist" aria-label="Resume steps">
              {STEPS.map((s, i) => (
                <button key={s} onClick={() => setStep(i)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-bold min-h-[40px] ${step === i ? 'bg-violet-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {i + 1}. {s}
                </button>
              ))}
            </div>
            <h2 className="text-xl font-extrabold mt-3 mb-4">{STEPS[step]}</h2>
            {stepContent()}
            <div className="flex justify-between gap-3 mt-6">
              <button disabled={step === 0} onClick={() => setStep(step - 1)}
                className="rounded-xl border border-slate-300 font-semibold px-5 py-3 min-h-[48px] disabled:opacity-40">Back</button>
              {step < STEPS.length - 1
                ? <button onClick={() => setStep(step + 1)} className="rounded-xl bg-violet-700 text-white font-bold px-6 py-3 min-h-[48px]">Next</button>
                : <button onClick={() => setTab('preview')} className="rounded-xl bg-emerald-600 text-white font-bold px-6 py-3 min-h-[48px] lg:hidden">Preview Dekhein</button>}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-4 sm:p-5 grid gap-3">
            <p className="font-extrabold">Quick Actions</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button onClick={() => setD(sampleResume)} className="rounded-xl bg-violet-100 text-violet-800 font-semibold px-3 py-3 min-h-[48px] text-sm">Sample Data Bharein</button>
              <button onClick={() => { if (confirm('Saara data clear kar dun?')) setD(emptyResume) }} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 text-red-700 font-semibold px-3 py-3 min-h-[48px] text-sm"><RotateCcw size={16} /> Clear All</button>
              <button onClick={exportJson} className="rounded-xl bg-slate-100 text-slate-700 font-semibold px-3 py-3 min-h-[48px] text-sm">Backup Download</button>
              <button onClick={() => fileRef.current?.click()} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 text-slate-700 font-semibold px-3 py-3 min-h-[48px] text-sm"><Upload size={16} /> Backup Import</button>
              <input ref={fileRef} type="file" accept="application/json" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) importJson(f); e.target.value = '' }} />
            </div>
            <p className="text-[13px] text-slate-500">Draft is browser mein auto-save hota hai. Doosre device ke liye Backup use karein.</p>
          </div>
        </section>

        <section className={`grid gap-5 min-w-0 ${tab === 'edit' ? 'hidden lg:grid' : ''}`}>
          <div className="no-print">{atsPanel}</div>
          <div className="rounded-3xl bg-slate-300/60 p-2.5 sm:p-5 print-area">
            <ResumePreview d={d} />
          </div>
          <div className="no-print">{downloadBar}</div>
          <p className="no-print text-[13px] text-slate-500 text-center px-2">
            PDF ke liye print window mein "Save as PDF" chunein. Text selectable rahega — ATS friendly.
          </p>
        </section>
      </main>
    </div>
  )
}

import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk } from 'lucide-react'
import type { Project } from '@/lib/cms'

export function SectionLabel({ children, number }: { children: React.ReactNode; number?: string }) { return <div className="section-label"><span><Asterisk size={15}/>{children}</span>{number && <span>{number}</span>}</div> }
export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) { return <Link className={`text-link ${light ? 'text-link-light' : ''}`} href={href}>{children}<ArrowUpRight size={18}/></Link> }
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <Link href={`/work/${project.slug}`} className={`project-card project-card-${index % 4}`}>
    <div className={`project-visual visual-${project.visual}`}><span className="visual-top">JTD® / SELECTED WORK</span><div className="visual-title">{project.name}</div><span className="visual-bottom">{project.category} <ArrowUpRight size={19}/></span><span className="visual-note">ILLUSTRATIVE COVER</span></div>
    <div className="project-meta"><div><span className="project-category">{project.category} / {project.discipline}</span><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-arrow"><ArrowUpRight size={20}/></span></div>
    <div className="project-year">{project.year}</div>
  </Link>
}
export const disciplines = [
  { name: 'Designer', number: '01', title: 'Make it\nmatter.', text: 'Identities and digital experiences made to be seen, felt and remembered.', tag: 'VISUAL IDENTITY / UI & UX' },
  { name: 'Developer', number: '02', title: 'Make it\nwork.', text: 'Thoughtful digital products, built with purpose and precision.', tag: 'WEB / SOFTWARE' },
  { name: 'Strategist', number: '03', title: 'Make it\nmake sense.', text: 'Clear thinking that turns ambitious ideas into meaningful direction.', tag: 'POSITIONING / STRATEGY' },
  { name: 'Creative', number: '04', title: 'Make it\ndifferent.', text: 'A playground for experimentation, exploration and the unexpected.', tag: 'IDEAS / EXPERIMENTS' },
]
export function DisciplineGrid() { return <div className="discipline-grid">{disciplines.map((d, i) => <Link href={`/${d.name.toLowerCase()}`} key={d.name} className={`discipline-card discipline-${i}`}><div className="discipline-top"><span>({d.number}) THE {d.name.toUpperCase()}</span><ArrowUpRight size={20}/></div><h3>{d.title.split('\n').map((line, j) => <span key={j}>{line}<br/></span>)}</h3><p>{d.text}</p><span className="discipline-tag">{d.tag}</span></Link>)}</div> }
export function Footer() { return <footer id="contact" className="footer"><div className="footer-top"><SectionLabel>HAVE A PROJECT IN MIND?</SectionLabel><div className="footer-head"><h2>Let&apos;s make<br/><span>something</span><br/>matter<span className="orange">.</span></h2><div className="footer-aside"><p>Good things start with a conversation. Let&apos;s make yours the next one.</p><a href="mailto:hello@jannythedesigner.com" className="round-arrow" aria-label="Email JannyTheDesigner"><ArrowUpRight size={30}/></a><small>EMAIL ADDRESS IS A PLACEHOLDER</small></div></div></div><div className="footer-bottom"><Link href="/" className="footer-logo">jannythedesigner<span>.</span></Link><p>DESIGN. DEVELOPMENT. STRATEGY. CREATIVITY.</p><a href="#top">BACK TO TOP <ArrowRight size={14}/></a></div></footer> }
export function PageTop({ label, title, description, theme = '' }: { label: string; title: string; description: string; theme?: string }) { return <section className={`inner-hero ${theme}`}><div className="inner-kicker"><span>JANNYTHEDESIGNER / {label.toUpperCase()}</span><span>AN INDEPENDENT CREATIVE PRACTICE <ArrowDownRight size={17}/></span></div><h1>{title}</h1><div className="inner-hero-bottom"><p>{description}</p><span>SCROLL TO EXPLORE ↓</span></div></section> }

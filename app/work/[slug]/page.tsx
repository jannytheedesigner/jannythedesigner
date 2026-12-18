import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Navigation } from '@/components/portfolio/navigation'
import { Footer, ProjectCard, SectionLabel } from '@/components/portfolio/shared'
import { getProjects } from '@/lib/cms'

export async function generateStaticParams() { return (await getProjects()).map(p => ({ slug: p.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = (await getProjects()).find(p => p.slug === slug); return { title: project?.name ?? 'Project' } }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const projects = await getProjects()
  const project = projects.find(p => p.slug === slug)
  if (!project) notFound()
  const related = projects.filter(p => p.slug !== slug && p.discipline === project.discipline).slice(0, 2)
  return <main id="top"><Navigation/><section className="case-hero section-pad"><Link href="/#work" className="back-link">← BACK TO SELECTED WORK</Link><div className="case-title"><span>SELECTED WORK / {project.category.toUpperCase()}</span><h1>{project.name}<span>.</span></h1><p>{project.description}</p></div><div className={`case-visual visual-${project.visual}`}><span>JTD® / PROJECT COVER</span><strong>{project.name}</strong><span>ILLUSTRATIVE COVER — PROJECT IMAGERY TO BE ADDED</span></div><div className="case-facts"><div><span>CLIENT</span><strong>TO BE ADDED</strong></div><div><span>INDUSTRY</span><strong>TO BE ADDED</strong></div><div><span>YEAR</span><strong>{project.year}</strong></div><div><span>DISCIPLINE</span><strong>{project.discipline}</strong></div></div></section>
  <section className="case-story section-pad"><SectionLabel number="(THE STORY)">BEHIND THE WORK</SectionLabel><div className="story-row"><span>THE CHALLENGE</span><p>{project.challenge}</p></div><div className="story-row"><span>THE APPROACH & SOLUTION</span><p>{project.approach}</p></div><div className="story-row"><span>MY ROLE</span><p>{project.role}</p></div><div className="story-row"><span>TOOLS & TECHNOLOGIES</span><p>{project.tools}</p></div><div className="story-row"><span>OUTCOME & GALLERY</span><p>Project outcomes and gallery imagery to be added.</p></div></section>
  {related.length > 0 && <section className="work-section section-pad"><SectionLabel number="(KEEP EXPLORING)">MORE SELECTED WORK</SectionLabel><div className="section-heading"><h2>MORE GOOD<br/><span>WORK.</span></h2><Link className="text-link" href="/#work">View all projects <ArrowUpRight size={18}/></Link></div><div className="project-grid">{related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div></section>}<Footer/></main>
}

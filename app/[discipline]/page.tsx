import { notFound } from 'next/navigation'
import { Navigation } from '@/components/portfolio/navigation'
import { Footer, PageTop, ProjectCard, SectionLabel, TextLink } from '@/components/portfolio/shared'
import { getProjects } from '@/lib/cms'

const content = {
  designer: { name: 'Designer', title: 'Making brands impossible to ignore.', description: 'Visual identities, digital experiences and creative directions built to communicate, connect and stand out.', intro: 'Bold ideas.\nBeautifully considered.', paragraph: 'Design is more than how something looks. It is how an idea finds its voice, earns attention and connects with people.', services: ['Brand identity', 'UI / UX design', 'Visual explorations', 'Creative direction'], approach: 'Make it meaningful. Make it memorable.' },
  developer: { name: 'Developer', title: 'Engineering digital experiences that work.', description: 'I design and develop scalable digital products, web applications and software solutions that solve real problems.', intro: 'Thoughtful solutions.\nBuilt to work.', paragraph: 'Good technology should make the complex feel simple. I bring structure, usability and care to every stage of a digital product.', services: ['Frontend: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS', 'Backend: Laravel, PHP, Node.js, REST APIs', 'Infrastructure: MySQL, Supabase, Git, VPS hosting, NGINX, PM2', 'Process: Discover, design, develop, refine'], approach: 'From the first question to the final detail.' },
  strategist: { name: 'Strategist', title: 'Good design starts with better thinking.', description: 'I help transform ideas into clear brand directions, meaningful positioning and digital strategies.', intro: 'Clarity before\ncreativity.', paragraph: 'The strongest work begins with asking better questions. Strategy gives an idea the focus it needs to become something people understand and believe in.', services: ['Brand strategy', 'Brand positioning', 'Brand architecture', 'Digital strategy'], approach: 'Find the truth. Define the direction. Make it matter.' },
  creative: { name: 'Creative', title: 'Curiosity is part of the process.', description: 'A space for visual explorations, personal projects and ideas that do not need to fit neatly into a box.', intro: 'What if is a\ngreat place to start.', paragraph: 'Experiments make room for unexpected connections. This is where ideas can stretch, move and become something new.', services: ['Creative experiments', 'Visual explorations', 'Motion & concepts', 'Design research'], approach: 'Stay curious. Keep making.' },
}
type Discipline = keyof typeof content
export function generateStaticParams() { return Object.keys(content).map(discipline => ({ discipline })) }
export async function generateMetadata({ params }: { params: Promise<{ discipline: string }> }) { const { discipline } = await params; const item = content[discipline as Discipline]; return { title: item ? `The ${item.name}` : 'Not found' } }
export default async function DisciplinePage({ params }: { params: Promise<{ discipline: string }> }) {
  const { discipline } = await params
  const item = content[discipline as Discipline]
  if (!item) notFound()
  const projects = await getProjects()
  const matching = projects.filter(p => p.discipline.toLowerCase() === discipline || (discipline === 'designer' && ['infinitypay', 'investors-edge-africa'].includes(p.slug)))
  return <main id="top"><Navigation/><PageTop label={`The ${item.name}`} title={item.title} description={item.description} theme={`inner-${discipline}`}/>
    <section className="discipline-intro section-pad"><SectionLabel number="(THE PRACTICE)">A DIFFERENT PERSPECTIVE</SectionLabel><div className="intro-layout"><h2>{item.intro.split('\n').map((line, i) => <span key={i}>{line}<br/></span>)}</h2><div><p>{item.paragraph}</p><TextLink href="/#contact">Start a conversation</TextLink></div></div></section>
    <section className="expertise-section section-pad"><SectionLabel number="(WHAT I DO)">THE TOOLKIT</SectionLabel><div className="expertise-list">{item.services.map((service, i) => <div key={service}><span>0{i + 1}</span><h3>{service}</h3><span>↗</span></div>)}</div></section>
    {matching.length > 0 ? <section className="work-section section-pad"><SectionLabel number="(SELECTED WORK)">IDEAS IN PRACTICE</SectionLabel><div className="section-heading"><h2>WORK THAT<br/><span>SPEAKS.</span></h2><p>A selection of projects across disciplines, each with a different challenge at its heart.</p></div><div className="project-grid">{matching.map((p, i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div></section> : <section className="creative-poster"><span>EXPLORATION / ALWAYS IN PROGRESS</span><strong>WHAT<br/>IF<span>?</span></strong><p>Space to play. Permission to try. Room to become.</p></section>}
    <section className="approach-section section-pad"><SectionLabel number="(THE APPROACH)">A LITTLE PHILOSOPHY</SectionLabel><h2>{item.approach}</h2><p>Every project is an opportunity to listen closely, think clearly and create with intention.</p></section><Footer/>
  </main>
}

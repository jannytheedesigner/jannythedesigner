import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Navigation } from '@/components/portfolio/navigation'
import {
  Footer,
  ProjectCard,
  SectionLabel,
  visualThemes,
} from '@/components/portfolio/shared'
import { getProjects } from '@/lib/cms'
import { cn } from '@/lib/utils'

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = (await getProjects()).find((p) => p.slug === slug)
  return { title: project?.name ?? 'Project' }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const projects = await getProjects()
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()
  const related = projects
    .filter((p) => p.slug !== slug && p.discipline === project.discipline)
    .slice(0, 2)

  return (
    <main id="top">
      <Navigation />

      <section className="px-[5%] pb-[100px] pt-[35px] max-[800px]:pb-[75px]">
        <Link
          href="/#work"
          className="text-[14px] font-extrabold tracking-[0.07em]"
        >
          ← BACK TO SELECTED WORK
        </Link>

        <div className="pb-[60px] pt-[100px] max-[520px]:pb-10 max-[520px]:pt-[70px]">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            SELECTED WORK / {project.category.toUpperCase()}
          </span>
          <h1 className="my-[30px] max-w-[1100px] text-[clamp(55px,8vw,125px)] leading-[0.95] tracking-[-0.085em]">
            {project.name}
            <span className="text-primary">.</span>
          </h1>
          <p className="max-w-[500px] text-[17px] leading-[1.6]">
            {project.description}
          </p>
        </div>

        <div
          className={cn(
            'flex min-h-[520px] flex-col justify-between p-[30px] max-[800px]:min-h-[400px] max-[520px]:min-h-[300px]',
            visualThemes[project.visual] ?? 'bg-secondary text-background',
          )}
        >
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            JTD® / PROJECT COVER
          </span>
          <strong className="text-[clamp(55px,10vw,150px)] font-[950] leading-[0.9] tracking-[-0.09em]">
            {project.name}
          </strong>
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            ILLUSTRATIVE COVER — PROJECT IMAGERY TO BE ADDED
          </span>
        </div>

        <div className="grid grid-cols-4 gap-5 pt-[30px] max-[520px]:grid-cols-2">
          <div className="flex flex-col gap-[10px]">
            <span className="text-[14px] font-extrabold tracking-[0.08em]">
              CLIENT
            </span>
            <strong className="text-[13px]">TO BE ADDED</strong>
          </div>
          <div className="flex flex-col gap-[10px]">
            <span className="text-[14px] font-extrabold tracking-[0.08em]">
              INDUSTRY
            </span>
            <strong className="text-[13px]">TO BE ADDED</strong>
          </div>
          <div className="flex flex-col gap-[10px]">
            <span className="text-[14px] font-extrabold tracking-[0.08em]">
              YEAR
            </span>
            <strong className="text-[13px]">{project.year}</strong>
          </div>
          <div className="flex flex-col gap-[10px]">
            <span className="text-[14px] font-extrabold tracking-[0.08em]">
              DISCIPLINE
            </span>
            <strong className="text-[13px]">{project.discipline}</strong>
          </div>
        </div>
      </section>

      <section className="bg-background px-[5%] pb-[100px] pt-0 max-[800px]:pb-[75px]">
        <SectionLabel number="(THE STORY)">BEHIND THE WORK</SectionLabel>
        <div className="grid grid-cols-[1fr_2fr] gap-[30px] border-b border-border py-[35px] max-[520px]:grid-cols-1 max-[520px]:gap-[15px]">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            THE CHALLENGE
          </span>
          <p className="m-0 text-[18px] leading-[1.6]">{project.challenge}</p>
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-[30px] border-b border-border py-[35px] max-[520px]:grid-cols-1 max-[520px]:gap-[15px]">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            THE APPROACH & SOLUTION
          </span>
          <p className="m-0 text-[18px] leading-[1.6]">{project.approach}</p>
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-[30px] border-b border-border py-[35px] max-[520px]:grid-cols-1 max-[520px]:gap-[15px]">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            MY ROLE
          </span>
          <p className="m-0 text-[18px] leading-[1.6]">{project.role}</p>
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-[30px] border-b border-border py-[35px] max-[520px]:grid-cols-1 max-[520px]:gap-[15px]">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            TOOLS & TECHNOLOGIES
          </span>
          <p className="m-0 text-[18px] leading-[1.6]">{project.tools}</p>
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-[30px] border-b border-border py-[35px] max-[520px]:grid-cols-1 max-[520px]:gap-[15px]">
          <span className="text-[14px] font-extrabold tracking-[0.08em]">
            OUTCOME & GALLERY
          </span>
          <p className="m-0 text-[18px] leading-[1.6]">
            Project outcomes and gallery imagery to be added.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-foreground px-[5%] py-[100px] text-background max-[800px]:py-[75px]">
          <SectionLabel
            number="(KEEP EXPLORING)"
            className="border-[#65777a]"
          >
            MORE SELECTED WORK
          </SectionLabel>
          <div className="mb-12 mt-[65px] flex items-end justify-between gap-10 max-[800px]:mb-[35px] max-[800px]:mt-[50px] max-[520px]:block">
            <h2 className="m-0 text-[clamp(48px,7.3vw,112px)] font-semibold leading-[0.8]">
              MORE GOOD
              <br />
              <span className="text-primary">WORK.</span>
            </h2>
            <Link
              className="inline-flex items-center gap-[35px] border-b border-current py-3 text-[14px] font-semibold transition-colors duration-200 hover:text-primary max-[520px]:mt-[25px]"
              href="/#work"
            >
              View all projects <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-[60px] max-[520px]:grid-cols-1 max-[520px]:gap-[45px]">
            {related.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}

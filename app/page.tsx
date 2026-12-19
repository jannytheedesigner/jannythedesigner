import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, Asterisk } from "lucide-react";
import { Navigation } from "@/components/portfolio/navigation";
import {
  DisciplineGrid,
  Footer,
  ProjectCard,
  SectionLabel,
  TextLink,
} from "@/components/portfolio/shared";
import { Reveal } from "@/components/portfolio/reveal";
import { getProjects } from "@/lib/cms";

export default async function Home() {
  const projects = await getProjects();
  return (
    <main id="top">
      <Navigation />

      <section className="px-[5%]">
        <div className="flex items-center justify-between gap-5 pb-[25px] pt-[22px] text-[12px] font-medium tracking-[0.08em]">
          <span>INDEPENDENT CREATIVE PRACTICE</span>
          <span className="max-[800px]:hidden">
            DESIGN + TECHNOLOGY + STRATEGY
          </span>
          <span className="flex items-center gap-[10px] max-[800px]:hidden">
            INDEPENDENT / WORKING EVERYWHERE <ArrowDownRight size={14} />
          </span>
        </div>

        <div className="grid grid-cols-[1.05fr_0.95fr] items-stretch gap-[4%] max-[800px]:grid-cols-1 max-[800px]:gap-[30px]">
          <div className="flex flex-col justify-between pb-[5px] pt-[22px] max-[800px]:pt-[15px]">
            <div className="flex items-center gap-[9px] text-[15px] font-semibold tracking-normal">
              <span className="inline-block h-2 w-2 rounded-full bg-primary" />{" "}
              HELLO, I&apos;M AHMED JANNY DAUD
            </div>
            <h1 className="mb-9 mt-[30px] text-[clamp(76px,9.3vw,100px)] font-[650] leading-[0.78] max-[800px]:my-[35px] max-[800px]:text-[clamp(70px,15vw,120px)]">
              IDEAS<span className="text-primary">.</span>
              <br />
              INTO
              <br />
              <span>IMPACT</span>
              <span className="text-primary">.</span>
            </h1>
            <div className="flex max-w-[440px] items-end justify-between gap-[30px] max-[800px]:max-w-none">
              <p className="m-0 max-w-[310px] text-[15px] font-medium leading-[1.55]">
                A multidisciplinary creative turning ideas into meaningful
                brands, digital products and experiences.
              </p>
              <Link
                href="#work"
                className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 hover:-rotate-45 hover:bg-primary hover:text-foreground"
                aria-label="Explore selected work"
              >
                <ArrowDown size={24} />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[455px] overflow-hidden bg-secondary max-[800px]:min-h-[390px] max-[520px]:min-h-[300px]">
            <Image
              src="/images/Social Media Profile - OrangeBg.png"
              alt="Abstract deep teal sculptural form with an orange accent"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute left-[22px] right-[22px] top-5 z-[1] flex justify-between text-[11px] font-extrabold leading-[1.1] tracking-[0.04em] text-background">
              <span>
                THINK BIG.
                <br />
                MAKE IT REAL.
              </span>
              <Asterisk size={27} />
            </div>
            <span className="absolute bottom-[22px] right-[22px] z-[1] text-right text-[9px] font-[750] leading-[1.3] text-background">
              A CREATIVE PRACTICE
              <br />
              WITHOUT THE BOX. © 2026
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 pb-7 pt-[25px] text-[12px] font-medium tracking-[0.08em] max-[800px]:text-[8px]">
          <span className="max-[520px]:max-w-[45%] max-[520px]:leading-[1.4]">
            DESIGNING IDEAS. BUILDING EXPERIENCES. SHAPING BRANDS.
          </span>
          <Link
            href="#disciplines"
            className="flex items-center gap-[10px] border-b border-foreground pb-[6px] max-[520px]:text-right"
          >
            EXPLORE THE DISCIPLINES <ArrowDownRight size={16} />
          </Link>
        </div>
      </section>

      <section
        className="bg-foreground px-[5%] py-[100px] text-background max-[800px]:py-[75px]"
        id="work"
      >
        <Reveal>
          <SectionLabel
            number="(01 — SELECTED WORK)"
            className="border-[#65777a]"
          >
            A SELECTION OF WHAT I DO
          </SectionLabel>
          <div className="mb-12 mt-[65px] flex items-end justify-between gap-10 max-[800px]:mb-[35px] max-[800px]:mt-[50px] max-[520px]:block">
            <h2 className="m-0 text-[clamp(48px,7.3vw,112px)] font-semibold leading-[0.8]">
              GOOD WORK.
              <br />
              <span className="text-primary">REAL IMPACT.</span>
            </h2>
            <div className="max-w-[285px] max-[520px]:mt-[25px]">
              <p className="mb-5 text-[15px] leading-[1.6]">
                Different challenges. Different disciplines. One shared
                ambition: make something that matters.
              </p>
              <span className="block text-[15px] font-semibold tracking-normal">
                A SELECTION OF PROJECTS ↓
              </span>
            </div>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-[60px] max-[520px]:grid-cols-1 max-[520px]:gap-[45px]">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
        </div>
        <div className="mt-[70px] flex items-center justify-between gap-5 border-t border-[#65777a] pt-5 text-[14px] font-[750] tracking-[0.07em]">
          <span>MORE IDEAS, MORE POSSIBILITIES.</span>
          <a href="#disciplines" className="flex items-center gap-[10px]">
            EXPLORE WHAT I DO <ArrowDownRight size={17} />
          </a>
        </div>
      </section>

      <section
        id="disciplines"
        className="bg-background px-[5%] py-[100px] max-[800px]:py-[75px]"
      >
        <Reveal>
          <SectionLabel number="(02 — FOUR PERSPECTIVES)">
            ONE MIND. MANY WAYS TO MAKE.
          </SectionLabel>
          <div className="mb-12 mt-[65px] flex items-end justify-between gap-10 max-[800px]:mb-[35px] max-[800px]:mt-[50px] max-[520px]:block">
            <h2 className="m-0 text-[clamp(48px,7.3vw,112px)] font-semibold leading-[0.8]">
              NOT ONE
              <br />
              <span className="text-primary">THING.</span>
            </h2>
            <p className="mb-5 max-w-[285px] text-[15px] leading-[1.6] max-[520px]:mt-[25px]">
              Creative thinking doesn&apos;t fit neatly into a box. Explore the
              four sides of what I do.
            </p>
          </div>
        </Reveal>
        <DisciplineGrid />
      </section>

      <section
        id="about"
        className="grid grid-cols-2 gap-[9%] bg-secondary px-[5%] py-[100px] text-background max-[800px]:grid-cols-1 max-[800px]:gap-0 max-[800px]:py-[75px]"
      >
        <div>
          <SectionLabel number="(03 — ABOUT)">
            THE PERSON BEHIND THE WORK
          </SectionLabel>
          <h2 className="m-0 mt-[70px] text-[clamp(48px,6vw,90px)] font-semibold leading-[0.8]">
            CURIOUS
            <br />
            BY <span className="text-primary">DESIGN.</span>
          </h2>
          <div className="mt-[70px] text-[clamp(180px,25vw,370px)] font-black leading-[0.8] tracking-[-0.13em] opacity-90 max-[800px]:hidden">
            j<span className="text-primary">.</span>
          </div>
        </div>
        <div className="pt-[90px] max-[800px]:pt-[50px]">
          <span className="block text-[15px] font-semibold tracking-normal">
            A LITTLE ABOUT ME
          </span>
          <h3 className="my-[25px] text-[clamp(28px,3vw,44px)] font-semibold leading-[1.08]">
            Creative by nature.
            <br />
            Multidisciplinary by choice.
          </h3>
          <p className="max-w-[490px] text-[15px] leading-[1.7] opacity-85">
            I&apos;m Ahmed Janny Daud, a multidisciplinary creative working
            where design, technology and strategy meet. From shaping a
            brand&apos;s first impression to building the product behind it, I
            bring ideas to life with intention.
          </p>
          <p className="max-w-[490px] text-[15px] leading-[1.7] opacity-85">
            My work spans branding, UI/UX, software engineering, digital
            strategy and creative direction. Different tools, same goal: make
            the complex feel clear and the meaningful feel unforgettable.
          </p>
          <TextLink href="/#contact">A little more conversation</TextLink>
          <div className="mt-[70px] flex justify-between gap-5 border-t border-[#809c9d] pt-[22px] max-[520px]:gap-[10px]">
            <div className="flex flex-col gap-[10px]">
              <strong className="text-[clamp(35px,4vw,60px)] max-[520px]:text-[36px]">
                6+
              </strong>
              <span className="text-[12px] font-semibold leading-[1.3]">
                YEARS OF
                <br />
                EXPERIENCE*
              </span>
            </div>
            <div className="flex flex-col gap-[10px]">
              <strong className="text-[clamp(35px,4vw,60px)] max-[520px]:text-[36px]">
                20+
              </strong>
              <span className="text-[12px] font-semibold leading-[1.3]">
                CLIENTS
                <br />
                WORKED WITH*
              </span>
            </div>
            <div className="flex flex-col gap-[10px]">
              <strong className="text-[clamp(35px,4vw,60px)] max-[520px]:text-[36px]">
                15+
              </strong>
              <span className="text-[12px] font-semibold leading-[1.3]">
                BRANDS BUILT
                <br />
                FROM SCRATCH*
              </span>
            </div>
          </div>
          <small className="mt-[25px] block text-[12px] font-semibold leading-[1.3] opacity-65">
            * EDITABLE PLACEHOLDER FIGURES
          </small>
        </div>
      </section>

      <Footer />
    </main>
  );
}

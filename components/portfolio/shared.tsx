import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
} from "lucide-react";
import type { Project } from "@/lib/cms";
import { cn } from "@/lib/utils";

export const visualThemes: Record<string, string> = {
  orange: "bg-primary text-foreground",
  teal: "bg-secondary text-background",
  dark: "bg-[#334b50] text-background",
  light: "bg-background text-foreground",
};

const disciplineCardThemes = [
  "bg-primary text-foreground",
  "bg-secondary text-background",
  "bg-[#bed1d2] text-foreground",
  "bg-foreground text-background",
];

const pageTopThemes: Record<string, string> = {
  designer: "bg-primary text-foreground",
  developer: "bg-background text-foreground",
  strategist: "bg-secondary text-background",
  creative: "bg-foreground text-background [&_h1]:text-primary",
};

export function SectionLabel({
  children,
  number,
  className,
}: {
  children: React.ReactNode;
  number?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-[15px] border-t border-current pt-[15px] text-[12px] font-medium tracking-[0.08em]",
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <Asterisk size={15} />
        {children}
      </span>
      {number && <span>{number}</span>}
    </div>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-[35px] border-b border-current py-3 text-[14px] font-semibold transition-colors duration-200 hover:text-primary",
        className,
      )}
      href={href}
    >
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}

export function ProjectCard({
  project,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <Link href={`/work/${project.slug}`} className="group block min-w-0">
      <div
        className={cn(
          "relative flex h-[clamp(250px,32vw,350px)] flex-col justify-between overflow-hidden p-6 transition-[filter] duration-250 group-hover:brightness-90 max-[520px]:h-[320px]",
          visualThemes[project.visual] ?? "bg-secondary text-background",
        )}
      >
        <span className="text-[12px] font-semibold">JTD® / SELECTED WORK</span>
        <span className="flex items-end justify-between text-[12px] font-semibold">
          {project.category} <ArrowUpRight size={19} />
        </span>
        <span className="absolute right-6 top-6 text-[12px] font-semibold opacity-70">
          ILLUSTRATIVE COVER
        </span>
      </div>
      <div className="flex justify-between gap-5 pt-[22px]">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] opacity-70">
            {project.category} / {project.discipline}
          </span>
          <h3 className="mb-2 mt-[10px] text-[clamp(21px,2vw,30px)] font-semibold leading-[1.1]">
            {project.name}
          </h3>
          <p className="m-0 text-[15px] leading-[1.6] opacity-75">
            {project.description}
          </p>
        </div>
        <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full border border-current transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-foreground">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="mt-[15px] text-[12px] font-semibold uppercase tracking-[0.08em] opacity-70">
        {project.year}
      </div>
    </Link>
  );
}

export const disciplines = [
  {
    name: "Designer",
    number: "01",
    title: "Make it\nmatter.",
    text: "Identities and digital experiences made to be seen, felt and remembered.",
    tag: "VISUAL IDENTITY / UI & UX",
  },
  {
    name: "Developer",
    number: "02",
    title: "Make it\nwork.",
    text: "Thoughtful digital products, built with purpose and precision.",
    tag: "WEB / SOFTWARE",
  },
  {
    name: "Strategist",
    number: "03",
    title: "Make it\nmake sense.",
    text: "Clear thinking that turns ambitious ideas into meaningful direction.",
    tag: "POSITIONING / STRATEGY",
  },
  {
    name: "Creative",
    number: "04",
    title: "Make it\ndifferent.",
    text: "A playground for experimentation, exploration and the unexpected.",
    tag: "IDEAS / EXPERIMENTS",
  },
];

export function DisciplineGrid() {
  return (
    <div className="grid grid-cols-4 gap-[3px] max-[800px]:grid-cols-2">
      {disciplines.map((d, i) => (
        <Link
          href={`/${d.name.toLowerCase()}`}
          key={d.name}
          className={cn(
            "flex min-h-[355px] flex-col justify-between p-[22px] transition-transform duration-250 hover:-translate-y-[7px] max-[800px]:min-h-[300px] max-[520px]:min-h-[265px] max-[520px]:p-4",
            disciplineCardThemes[i],
          )}
        >
          <div className="flex items-start justify-between text-[12px] font-semibold tracking-[0.06em]">
            <span>
              ({d.number}) THE {d.name.toUpperCase()}
            </span>
            <ArrowUpRight size={20} />
          </div>
          <h3 className="mb-5 mt-[45px] text-[clamp(27px,3.15vw,38px)] font-semibold leading-[0.83] max-[800px]:text-[clamp(35px,6vw,50px)] max-[520px]:mb-[15px] max-[520px]:mt-[35px] max-[520px]:text-[31px]">
            {d.title.split("\n").map((line, j) => (
              <span key={j}>
                {line}
                <br />
              </span>
            ))}
          </h3>
          <p className="m-0 max-w-[220px] text-[15px] leading-[1.55] max-[520px]:text-[12px]">
            {d.text}
          </p>
          <span className="mt-[30px] text-[12px] font-semibold tracking-[0.06em] max-[520px]:text-[8px]">
            {d.tag}
          </span>
        </Link>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-primary px-[5%] pb-[25px] pt-[70px] text-foreground"
    >
      <div>
        <SectionLabel>HAVE A PROJECT IN MIND?</SectionLabel>
        <div className="flex items-end justify-between gap-[30px] max-[520px]:block">
          <h2 className="my-[65px] text-[clamp(55px,8.6vw,135px)] font-bold leading-[0.7] tracking-[-0.05em] max-[520px]:mb-[35px] max-[520px]:mt-[55px]">
            Let&apos;s make
            <br />
            <span className="text-background">something</span>
            <br />
            matter<span className="text-background">.</span>
          </h2>
          <div className="mb-[70px] max-w-[350px] max-[520px]:mb-[55px]">
            <p className="text-[16px] leading-[1.4]">
              Good things start with a conversation. Let&apos;s make yours the
              next one.
            </p>
            <a
              href="mailto:hello@jannythedesigner.com"
              className="mb-[10px] mt-7 flex h-[55px] w-[55px] flex-none items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 hover:-rotate-45 hover:bg-primary hover:text-foreground"
              aria-label="Email JannyTheDesigner"
            >
              <ArrowUpRight size={30} />
            </a>
            <small className="text-[11px] font-semibold">
              EMAIL ADDRESS IS A PLACEHOLDER
            </small>
          </div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-[25px] border-t border-foreground pt-[25px] max-[520px]:flex-col max-[520px]:items-start">
        <Link
          href="/"
          className="whitespace-nowrap text-[19px] font-black tracking-[-1.3px]"
        >
          jannythedesigner<span className="text-background">.</span>
        </Link>
        <p className="text-[12px] font-semibold tracking-[0.06em] max-[520px]:m-0">
          DESIGN. DEVELOPMENT. STRATEGY. CREATIVITY.
        </p>
        <a
          href="#top"
          className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em]"
        >
          BACK TO TOP <ArrowRight size={14} />
        </a>
      </div>
    </footer>
  );
}

export function PageTop({
  label,
  title,
  description,
  theme = "",
}: {
  label: string;
  title: string;
  description: string;
  theme?: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col py-16",
        pageTopThemes[theme] ?? theme,
      )}
    >
      <div className="container mx-auto flex flex-col gap-8 px-4 lg:px-8">
        <div className="flex flex-row text-sm">
          <span>JANNYTHEDESIGNER / {label.toUpperCase()}</span>
          <span className="ml-auto flex flex-row gap-4 max-[520px]:hidden">
            AN INDEPENDENT CREATIVE PRACTICE <ArrowDownRight size={17} />
          </span>
        </div>
        <h1 className="max-w-2xl text-3xl font-semibold leading-[90%] tracking-tight lg:text-7xl">
          {title}
        </h1>
        <div className="flex items-end justify-between gap-[30px] max-[520px]:flex-col max-[520px]:items-start">
          <p className="m-0 max-w-[480px] text-[17px] leading-[1.6]">
            {description}
          </p>
          <span className="text-[14px] font-semibold tracking-[0.07em]">
            SCROLL TO EXPLORE
          </span>
        </div>
      </div>
    </section>
  );
}

import { notFound } from "next/navigation";
import { Navigation } from "@/components/portfolio/navigation";
import {
  Footer,
  PageTop,
  ProjectCard,
  SectionLabel,
  TextLink,
} from "@/components/portfolio/shared";
import { getProjects } from "@/lib/cms";

const content = {
  designer: {
    name: "Designer",
    title: "Making brands impossible to ignore.",
    description:
      "Visual identities, digital experiences and creative directions built to communicate, connect and stand out.",
    intro: "Bold ideas.\nConsidered.",
    paragraph:
      "Design is more than how something looks. It is how an idea finds its voice, earns attention and connects with people.",
    services: [
      "Brand identity",
      "UI / UX design",
      "Visual explorations",
      "Creative direction",
    ],
    approach: "Make it meaningful. Make it memorable.",
  },
  developer: {
    name: "Developer",
    title: "Engineering digital experiences that work.",
    description:
      "I design and develop scalable digital products, web applications and software solutions that solve real problems.",
    intro: "Thoughtful solutions.\nBuilt to work.",
    paragraph:
      "Good technology should make the complex feel simple. I bring structure, usability and care to every stage of a digital product.",
    services: [
      "Frontend: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS",
      "Backend: Laravel, PHP, Node.js, REST APIs",
      "Infrastructure: MySQL, Supabase, Git, VPS hosting, NGINX, PM2",
      "Process: Discover, design, develop, refine",
    ],
    approach: "From the first question to the final detail.",
  },
  strategist: {
    name: "Strategist",
    title: "Good design starts with better thinking.",
    description:
      "I help transform ideas into clear brand directions, meaningful positioning and digital strategies.",
    intro: "Clarity before\ncreativity.",
    paragraph:
      "The strongest work begins with asking better questions. Strategy gives an idea the focus it needs to become something people understand and believe in.",
    services: [
      "Brand strategy",
      "Brand positioning",
      "Brand architecture",
      "Digital strategy",
    ],
    approach: "Find the truth. Define the direction. Make it matter.",
  },
  creative: {
    name: "Creative",
    title: "Curiosity is part of the process.",
    description:
      "A space for visual explorations, personal projects and ideas that do not need to fit neatly into a box.",
    intro: "What if is a\ngreat place to start.",
    paragraph:
      "Experiments make room for unexpected connections. This is where ideas can stretch, move and become something new.",
    services: [
      "Creative experiments",
      "Visual explorations",
      "Motion & concepts",
      "Design research",
    ],
    approach: "Stay curious. Keep making.",
  },
};

type Discipline = keyof typeof content;

export function generateStaticParams() {
  return Object.keys(content).map((discipline) => ({ discipline }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ discipline: string }>;
}) {
  const { discipline } = await params;
  const item = content[discipline as Discipline];
  return { title: item ? `The ${item.name}` : "Not found" };
}

export default async function DisciplinePage({
  params,
}: {
  params: Promise<{ discipline: string }>;
}) {
  const { discipline } = await params;
  const item = content[discipline as Discipline];
  if (!item) notFound();
  const projects = await getProjects();
  const matching = projects.filter(
    (p) =>
      p.discipline.toLowerCase() === discipline ||
      (discipline === "designer" &&
        ["infinitypay", "investors-edge-africa"].includes(p.slug)),
  );

  return (
    <main id="top">
      <Navigation />
      <PageTop
        label={`The ${item.name}`}
        title={item.title}
        description={item.description}
        theme={discipline}
      />

      <section className="bg-background px-[5%] py-[100px] max-[800px]:py-[75px]">
        <SectionLabel number="(THE PRACTICE)">
          A DIFFERENT PERSPECTIVE
        </SectionLabel>
        <div className="grid grid-cols-[1.2fr_0.8fr] gap-[10%] pt-[70px] max-[800px]:grid-cols-1 max-[800px]:gap-[30px]">
          <h2 className="m-0 text-[clamp(45px,5.2vw,80px)] font-semibold leading-[0.8]">
            {item.intro.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </h2>
          <div>
            <p className="m-0 mb-5 text-[16px] leading-[1.7]">
              {item.paragraph}
            </p>
            <TextLink href="/#contact">Start a conversation</TextLink>
          </div>
        </div>
      </section>

      <section className="px-[5%] pb-[100px] pt-0 max-[800px]:pb-[75px]">
        <SectionLabel number="(WHAT I DO)">THE TOOLKIT</SectionLabel>
        <div className="mt-[60px]">
          {item.services.map((service, i) => (
            <div
              key={service}
              className="grid grid-cols-[70px_1fr_30px] items-center gap-5 border-b border-border py-[25px]"
            >
              <span className="text-[11px] font-[750]">0{i + 1}</span>
              <h3 className="m-0 text-[clamp(20px,2.6vw,36px)]">{service}</h3>
              <span className="text-[11px] font-[750]">↗</span>
            </div>
          ))}
        </div>
      </section>

      {matching.length > 0 ? (
        <section className="bg-foreground px-[5%] py-[100px] text-background max-[800px]:py-[75px]">
          <SectionLabel
            number="(SELECTED WORK)"
            className="border-[#65777a]"
          >
            IDEAS IN PRACTICE
          </SectionLabel>
          <div className="mb-12 mt-[65px] flex items-end justify-between gap-10 max-[800px]:mb-[35px] max-[800px]:mt-[50px] max-[520px]:block">
            <h2 className="m-0 text-[clamp(48px,7.3vw,112px)] font-semibold leading-[0.8]">
              WORK THAT
              <br />
              <span className="text-primary">SPEAKS.</span>
            </h2>
            <p className="mb-5 max-w-[285px] text-[15px] leading-[1.6] max-[520px]:mt-[25px]">
              A selection of projects across disciplines, each with a different
              challenge at its heart.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-[60px] max-[520px]:grid-cols-1 max-[520px]:gap-[45px]">
            {matching.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      ) : (
        <section className="flex min-h-[600px] flex-col justify-between bg-primary px-[5%] py-[35px] text-foreground">
          <span className="text-[11px] font-extrabold tracking-[0.07em]">
            EXPLORATION / ALWAYS IN PROGRESS
          </span>
          <strong className="text-[clamp(100px,20vw,300px)] leading-[0.7] tracking-[-0.12em]">
            WHAT
            <br />
            IF<span className="text-background">?</span>
          </strong>
          <p className="text-[11px] font-extrabold tracking-[0.07em]">
            Space to play. Permission to try. Room to become.
          </p>
        </section>
      )}

      <section className="bg-background px-[5%] py-[100px] max-[800px]:py-[75px]">
        <SectionLabel number="(THE APPROACH)">A LITTLE PHILOSOPHY</SectionLabel>
        <h2 className="mb-[30px] mt-20 max-w-[800px] text-[clamp(52px,7vw,100px)] font-semibold leading-[0.83] tracking-[-0.04em]">
          {item.approach}
        </h2>
        <p className="max-w-[400px] text-[15px] leading-[1.6]">
          Every project is an opportunity to listen closely, think clearly and
          create with intention.
        </p>
      </section>

      <Footer />
    </main>
  );
}

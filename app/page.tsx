import { portfolioData } from "@/data/portfolio";
import { AnimatedTree } from "@/components/AnimatedTree";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroPixelGrid } from "@/components/HeroPixelGrid";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { HeroLouverReveal } from "@/components/HeroLouverReveal";
import { TechEcosystemHub } from "@/components/TechEcosystemHub";

export default function Home() {
  const { name, role, location, summary, contact, skills, projects, education } =
    portfolioData;

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-cream text-forest">
      <CustomCursor />
      {/* Dark-to-Light Sticky Hero Wrapper: stays pinned while content slides over it */}
      <div className="sticky top-0 z-0 overflow-hidden bg-[linear-gradient(105deg,_#09211B_0%,_#123D32_38%,_#4A6E5D_64%,_#E6E4D8_84%,_#FAF8F1_100%)] text-cream">
        <HeroLouverReveal />
        <HeroPixelGrid />

        {/* Top Navigation */}
        <header className="relative z-50 bg-transparent">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <a
              href="#top"
              className="group flex items-center gap-2.5 font-serif text-2xl font-semibold tracking-tight text-cream"
            >
              <span className="h-2 w-2 rounded-full bg-sand transition-transform group-hover:scale-125" />
              <span>{name}</span>
            </a>

            <nav className="hidden items-center gap-1 rounded-full border border-sage/25 bg-[#09211B]/45 p-1.5 text-sm font-medium text-cream/85 backdrop-blur-md md:flex">
              <a
                href="#skills"
                className="rounded-full px-4 py-1.5 transition-all hover:bg-emerald/40 hover:text-sand"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="rounded-full px-4 py-1.5 transition-all hover:bg-emerald/40 hover:text-sand"
              >
                Projects
              </a>
              <a
                href="#education"
                className="rounded-full px-4 py-1.5 transition-all hover:bg-emerald/40 hover:text-sand"
              >
                Education
              </a>
              <a
                href="#contact"
                className="rounded-full px-4 py-1.5 transition-all hover:bg-emerald/40 hover:text-sand"
              >
                Contact
              </a>
            </nav>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-sand px-5 py-2 text-sm font-semibold text-forest shadow-sm transition-all hover:-translate-y-0.5 hover:bg-cream"
            >
              <span>Hire Me</span>
              <span aria-hidden="true" className="text-xs">
                ↗
              </span>
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <section id="top" className="relative">

          <div className="relative mx-auto grid min-h-[520px] max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:-translate-y-12">
              <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight sm:text-6xl md:text-7xl">
                <span className="text-cream">Ayesha </span>
                <span className="text-sand">Saddiqa</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
                {summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 rounded-full bg-sand px-7 py-3 text-sm font-semibold text-forest transition-transform hover:-translate-y-0.5 hover:bg-cream"
                >
                  <span>Explore Projects</span>
                  <span aria-hidden="true" className="text-xs">
                    ↗
                  </span>
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-sage/50 px-7 py-3 text-sm font-medium text-cream transition-colors hover:border-sand hover:text-sand"
                >
                  Get in Touch
                </a>
              </div>

              <div className="mt-7">
                <SkillsMarquee />
              </div>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:translate-x-28 lg:translate-y-4 lg:justify-end">
              <AnimatedTree />
            </div>
          </div>
        </section>

        {/* Flowing Gooey Bottom Wave Connected to Tree Roots */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative -mt-16 w-full overflow-hidden leading-none sm:-mt-24"
        >
          <svg
            viewBox="0 0 1440 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-24 w-full sm:h-32 md:h-36"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveRibbon1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#123D32" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#D9C6A0" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#9BB7A3" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="waveRibbon2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#236B55" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#9BB7A3" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#D9C6A0" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Translucent gooey ribbons */}
            <path
              d="M0 78C260 132 540 36 860 88C1140 134 1310 68 1440 12V160H0V78Z"
              fill="url(#waveRibbon1)"
            />
            <path
              d="M0 98C320 42 640 142 960 94C1180 60 1330 92 1440 36V160H0V98Z"
              fill="url(#waveRibbon2)"
            />
            {/* Thin glowing champagne hairline */}
            <path
              d="M0 64C280 122 580 30 900 84C1160 128 1320 62 1440 18"
              stroke="#D9C6A0"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            {/* Solid cream transition into page body */}
            <path
              d="M0 112C340 148 680 58 1040 108C1240 136 1360 116 1440 84V160H0V112Z"
              fill="#FAF8F1"
            />
          </svg>
        </div>
      </div>

      <main className="relative z-10 flex-1 rounded-t-[2.5rem] bg-cream shadow-[0_-24px_60px_rgba(9,33,27,0.22)]">
        <TechEcosystemHub />

        {/* Skills Section */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald">
                Technical Stack
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-forest">
                Skills & Technologies
              </h2>
            </div>
            <p className="max-w-md text-sm text-forest/75">
              End-to-end capabilities across modern frontend frameworks,
              server-side APIs, databases, and headless CMS workflows.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-sage/40 bg-white/70 p-6 shadow-xs transition-colors hover:border-emerald/50"
              >
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-sage/40 bg-cream px-3 py-1 text-xs font-medium text-forest"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="border-y border-sage/30 bg-sand/20 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-emerald">
                  Selected Work
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold text-forest">
                  Featured Projects
                </h2>
              </div>
              <p className="max-w-md text-sm text-forest/75">
                Production client websites, bilingual English/Arabic (RTL) web
                applications, and full-stack platforms.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className={`flex flex-col justify-between rounded-2xl border border-sage/45 bg-cream p-7 shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-3xl font-semibold text-forest">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="mt-1 text-sm font-medium text-emerald">
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      {project.url && project.domain && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-1.5 text-xs font-medium text-cream transition-colors hover:bg-emerald"
                        >
                          {project.domain} ↗
                        </a>
                      )}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-forest/85">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-sage/30 pt-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-sage/25 px-2.5 py-1 font-mono text-xs text-forest"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald">
            Academic Background
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-forest">
            Education
          </h2>

          <div className="mt-8 space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-sage/45 bg-white/70 p-7 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-forest">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-emerald">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-sm text-forest/70">{edu.location}</p>
                </div>
                <span className="inline-flex self-start rounded-full border border-sand bg-sand/30 px-4 py-1.5 font-mono text-xs font-medium text-forest sm:self-center">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Contact & Footer */}
      <footer id="contact" className="relative z-10 bg-forest text-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sand">
                Get in Touch
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-cream">
                Let’s build something together.
              </h2>
              <p className="mt-3 max-w-md text-sm text-cream/80">
                Open to full-stack engineering roles, freelance client
                projects, and collaborations.
              </p>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${contact.email}`}
                className="text-base font-medium text-sand transition-colors hover:text-cream"
              >
                {contact.email}
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="text-cream/85 transition-colors hover:text-sand"
              >
                {contact.phone}
              </a>
              <div className="mt-2 flex items-center gap-5">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sage transition-colors hover:text-cream"
                >
                  {contact.linkedinLabel} ↗
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sage transition-colors hover:text-cream"
                >
                  {contact.githubLabel} ↗
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sage/20 pt-8 text-xs text-sage sm:flex-row">
            <p>© 2027 {name}. All rights reserved.</p>
            <p>Built with Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const focusAreas = [
  {
    title: "AI-native product platforms",
    description:
      "Helping product and engineering teams turn AI-assisted development and agentic product ideas into durable operating practice.",
  },
  {
    title: "UI platform and developer experience",
    description:
      "Building shared foundations, design systems, standards, and tooling that let teams move faster without losing coherence or quality.",
  },
  {
    title: "Admin experience and governance",
    description:
      "Working on enterprise product surfaces where configuration, trust, access, accessibility, and operational confidence all matter.",
  },
  {
    title: "Accessible product quality",
    description:
      "Treating accessibility as an engineering and product quality discipline: tooling, habits, accountability, and inclusive systems.",
  },
];

const evidence = [
  {
    org: "Zendesk",
    role: "Senior Director, Engineering - AgentX, AdminX, UI Platform",
    summary:
      "Lead 60+ people across 12 scrum teams in 3 countries, spanning AI-enabled agent workflows, administrator experience, UI Platform, design systems, accessibility, developer experience, and product quality.",
    points: [
      "Ran a 100% AI Development initiative across 20+ scrum teams, improving productivity measures while defects and incidents remained flat.",
      "Led unified navigation across 8 Zendesk products with distinct technology stacks, improving cross-product coherence while respecting local constraints.",
      "Partner across product, design, engineering, legal, compliance, customer-facing teams, and executives to make platform quality part of product execution.",
    ],
  },
  {
    org: "Salesforce",
    role: "Design System Infrastructure, Accessibility, UX Engineering",
    summary:
      "Worked hands-on as an engineer on Lightning Design System, managed the Design System Infrastructure engineering team, and built Salesforce's product accessibility organization.",
    points: [
      "Built the product accessibility organization from 3 to 12 people supporting 120+ products.",
      "Created scalable enablement systems: standards, tooling, automated testing, dashboards, VPAT workflows, training, and executive accountability.",
      "Brought design system, accessibility, and product quality work into regular engineering workflows.",
    ],
  },
  {
    org: "Google and Upstart UX",
    role: "UX Research, Consulting, Product Strategy",
    summary:
      "Managed Google UX research teams and later founded an independent UX consultancy advising technology companies and startups.",
    points: [
      "Led research across advertising and client-tool products including AdWords, AdSense, Toolbar, and Chrome.",
      "Advised Airbnb, SurveyMonkey, ZestCash, Hearsay Labs, and SlideShare on research strategy, information architecture, and product direction.",
      "Built an HCI and UX foundation that still shapes how I think about software people can actually use.",
    ],
  },
];

const workingPrinciples = [
  "Stay close to architecture, developer workflows, platform quality, and AI-assisted engineering.",
  "Use standards, tooling, operating rhythms, and feedback loops to make good decisions repeatable.",
  "Work through ambiguity with clear writing, structured judgment, and practical collaboration.",
  "Apply a multidisciplinary background across engineering, HCI/UX research, accessibility, design systems, and executive operations.",
];

const profileLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/richardboardman",
    primary: true,
  },
  {
    label: "PhD research",
    href: "/phd",
    primary: false,
  },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#161616] dark:bg-[#111412] dark:text-[#f5f0e8]">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#161616] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-[#f5f0e8] dark:focus:text-[#111412]"
        href="#content"
      >
        Skip to main content
      </a>

      <header id="top" className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#5d645f] dark:text-[#b7bbb7]"
        >
          <a className="font-semibold text-[#161616] dark:text-white" href="#top">
            Richard Boardman
          </a>
          <ul className="flex flex-wrap items-center gap-4">
            <li>
              <a className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="#work">
                Work
              </a>
            </li>
            <li>
              <a className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="#evidence">
                Evidence
              </a>
            </li>
            <li>
              <a className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="#principles">
                Approach
              </a>
            </li>
            <li>
              <a className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="/phd">
                PhD
              </a>
            </li>
            <li>
              <a className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="grid gap-10 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:py-16">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
              AI product platforms · UI platform · admin experience · accessibility
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
              I build the platform foundations behind complex, AI-enabled products.
            </h1>
          </div>
          <div className="max-w-xl lg:pb-2">
            <p className="text-xl leading-8 text-[#39413c] dark:text-[#d7dad6]">
              I&apos;m Rick Boardman, a senior engineering leader at Zendesk working across
              AgentX, AdminX, and UI Platform. I lead teams building agent and administrator
              workflows, design systems, accessibility infrastructure, developer experience,
              and AI-assisted engineering practices.
            </p>
            <p className="mt-5 text-lg leading-8 text-[#39413c] dark:text-[#d7dad6]">
              I&apos;m especially interested in roles where product craft, platform architecture,
              developer velocity, governance, and inclusive quality have to come together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {profileLinks.map((link) => (
                <a
                  key={link.href}
                  className={
                    link.primary
                      ? "rounded-full bg-[#161616] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a13c21] focus-visible:bg-[#a13c21] dark:bg-[#f5f0e8] dark:text-[#111412] dark:hover:bg-[#ffb088] dark:focus-visible:bg-[#ffb088]"
                      : "rounded-full border border-[#c9c0b3] px-5 py-3 text-sm font-semibold text-[#161616] transition hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:text-[#f5f0e8] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]"
                  }
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main id="content" className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10">
        <section id="work" aria-labelledby="work-heading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <h2 id="work-heading" className="sr-only">
            What I work on
          </h2>
          {focusAreas.map((area) => (
            <article key={area.title} className="border-t border-[#c9c0b3] pt-5 dark:border-[#414840]">
              <h3 className="text-lg font-semibold">{area.title}</h3>
              <p className="mt-3 leading-7 text-[#4c554f] dark:text-[#c9cdc8]">{area.description}</p>
            </article>
          ))}
        </section>

        <section id="evidence" className="border-y border-[#d8d0c4] py-12 dark:border-[#30362f]">
          <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
                Selected evidence
              </p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Large scope, close to the work.</h2>
              <p className="mt-5 leading-7 text-[#4c554f] dark:text-[#c9cdc8]">
                The common thread is platform leadership: creating the technical and organizational
                conditions for product teams to move at pace with quality.
              </p>
            </div>
            <div className="grid gap-8">
              {evidence.map((item) => (
                <article key={item.org} className="grid gap-4 border-t border-[#c9c0b3] pt-6 dark:border-[#414840] lg:grid-cols-[0.42fr_1fr]">
                  <div>
                    <h3 className="text-xl font-semibold">{item.org}</h3>
                    <p className="mt-2 text-sm font-semibold leading-6 text-[#5d645f] dark:text-[#b7bbb7]">{item.role}</p>
                  </div>
                  <div>
                    <p className="text-lg leading-8 text-[#39413c] dark:text-[#d7dad6]">{item.summary}</p>
                    <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-[#4c554f] dark:text-[#c9cdc8]">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="principles" className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
              How I work
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Technical leadership with a broad lens.</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {workingPrinciples.map((principle) => (
              <li key={principle} className="border-t border-[#c9c0b3] pt-5 text-lg leading-8 text-[#39413c] dark:border-[#414840] dark:text-[#d7dad6]">
                {principle}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 border-y border-[#d8d0c4] py-12 dark:border-[#30362f] lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
              PhD research
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Improving tool support for personal information management.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-[#39413c] dark:text-[#d7dad6]">
            <p>
              My PhD studied cross-tool personal information management: how people organize,
              retrieve, and make sense of files, email, and bookmarks when related work is
              scattered across different tools. It led to a CHI 2004 paper and a prototype
              called WorkspaceMirror.
            </p>
            <a
              className="inline-flex border border-[#c7b9a6] bg-[#f7f3ec] px-4 py-4 text-sm font-semibold hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:bg-[#111412] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]"
              href="/phd"
            >
              Read more about the PhD
            </a>
          </div>
        </section>

        <section id="contact" className="bg-[#e9dfd1] px-5 py-8 dark:bg-[#1c211d] sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">Let&apos;s talk.</h2>
              <p className="mt-3 max-w-xl leading-7 text-[#4c554f] dark:text-[#c9cdc8]">
                I&apos;m interested in senior engineering roles across AI product platforms,
                UI platform, developer experience, admin experience, accessibility, and product quality.
              </p>
            </div>
            <ul aria-label="Contact and profile links" className="grid gap-3 text-sm font-semibold sm:grid-cols-2">
              <li>
                <a className="block border border-[#c7b9a6] bg-[#f7f3ec] px-4 py-4 hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:bg-[#111412] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]" href="https://linkedin.com/in/richardboardman" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="block border border-[#c7b9a6] bg-[#f7f3ec] px-4 py-4 hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:bg-[#111412] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]" href="/phd">
                  PhD research
                </a>
              </li>
              <li>
                <a className="block border border-[#c7b9a6] bg-[#f7f3ec] px-4 py-4 hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:bg-[#111412] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]" href="https://github.com/rickschmoo/phd-thesis-cross-tool-pim-2004" target="_blank" rel="noopener noreferrer">
                  Thesis repository
                </a>
              </li>
              <li>
                <a className="block border border-[#c7b9a6] bg-[#f7f3ec] px-4 py-4 hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:bg-[#111412] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]" href="https://github.com/rickschmoo/richardboardman-2026" target="_blank" rel="noopener noreferrer">
                  Site source
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d8d0c4] pt-6 text-sm text-[#5d645f] dark:border-[#30362f] dark:text-[#b7bbb7]">
          <p>© copyright {year}</p>
          <a
            className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]"
            href="#top"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PhD Research | Richard Boardman",
  description:
    "Richard Boardman's PhD research, Improving Tool Support for Personal Information Management, on files, email, bookmarks, and cross-tool organization.",
};

const themes = [
  {
    title: "Files, email, and bookmarks",
    description:
      "The empirical work studied how people organize and retrieve personal information across three everyday tools rather than treating each tool in isolation.",
  },
  {
    title: "Multiple organizing strategies",
    description:
      "Participants used different strategies within individual tools and across tools, revealing the practical messiness behind apparently simple folder structures.",
  },
  {
    title: "Overlapping folders",
    description:
      "Many participants had similarly named or overlapping folders in different tool contexts, which suggested opportunities and risks for cross-tool integration.",
  },
  {
    title: "WorkspaceMirror",
    description:
      "The thesis developed and evaluated a prototype that let people mirror changes between file, email, and bookmark folders.",
  },
];

const relevance = [
  "Good product systems need to be judged from both tool-specific and cross-tool perspectives.",
  "Users need consistency, but they also need enough flexibility to adapt their organizing strategies over time.",
  "AI can now help connect, summarize, and recover context across tools, but the same product questions remain: what should be integrated, what should stay flexible, and how much control should the user keep?",
];

export default function PhdPage() {
  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#161616] dark:bg-[#111412] dark:text-[#f5f0e8]">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#161616] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-[#f5f0e8] dark:focus:text-[#111412]"
        href="#content"
      >
        Skip to main content
      </a>

      <header className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <nav aria-label="Page navigation" className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#5d645f] dark:text-[#b7bbb7]">
          <Link className="font-semibold text-[#161616] hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:text-white dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="/">
            Richard Boardman
          </Link>
          <ul className="flex flex-wrap items-center gap-4">
            <li>
              <Link className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="/#work">
                Work
              </Link>
            </li>
            <li>
              <Link className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="/#evidence">
                Evidence
              </Link>
            </li>
            <li>
              <Link className="hover:text-[#a13c21] focus-visible:text-[#a13c21] dark:hover:text-[#ffb088] dark:focus-visible:text-[#ffb088]" href="/#contact">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="py-12 sm:py-16">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
            PhD research · Human-computer interaction · 2004
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.03] text-balance sm:text-6xl">
            Improving tool support for personal information management.
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-8 text-[#39413c] dark:text-[#d7dad6]">
            My PhD at Imperial College London studied personal information management:
            how people acquire, organize, and retrieve information across files, email,
            and bookmarks. The work produced a CHI 2004 paper, a cross-tool prototype
            called WorkspaceMirror, and design guidance that still feels relevant in an
            AI-shaped product world.
          </p>
        </div>
      </header>

      <main id="content" className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10">
        <section className="grid gap-8 border-y border-[#d8d0c4] py-12 dark:border-[#30362f] lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
              Research problem
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">The problem crossed tool boundaries.</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-[#39413c] dark:text-[#d7dad6]">
            <p>
              The thesis was titled <cite>Improving Tool Support for Personal Information
              Management</cite>. It asked how better tool support could help individual computer
              users manage the volume and diversity of information they accumulated.
            </p>
            <p>
              The core empirical study looked across file, email, and bookmark management.
              That cross-tool lens was important: people did not organize information one
              tool at a time. They used multiple organizing strategies and often created
              overlapping folders in different places to support the same work.
            </p>
            <p>
              The CHI 2004 paper that came out of this work had a wonderfully direct title:
              <cite>Stuff goes into the computer and doesn&apos;t come out</cite>.
            </p>
          </div>
        </section>

        <section aria-labelledby="themes-heading" className="grid gap-4 sm:grid-cols-2">
          <h2 id="themes-heading" className="sr-only">
            Research themes
          </h2>
          {themes.map((theme) => (
            <article key={theme.title} className="border-t border-[#c9c0b3] pt-5 dark:border-[#414840]">
              <h3 className="text-lg font-semibold">{theme.title}</h3>
              <p className="mt-3 leading-7 text-[#4c554f] dark:text-[#c9cdc8]">{theme.description}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-8 border-y border-[#d8d0c4] py-12 dark:border-[#30362f] lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a13c21] dark:text-[#ffb088]">
              Prototype and findings
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">WorkspaceMirror explored consistency without pretending people are tidy.</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-[#39413c] dark:text-[#d7dad6]">
              WorkspaceMirror was a prototype for mirroring changes between file, email, and
              bookmark folders. The field study evaluated the prototype and also investigated
              how personal organizing behavior changed over time.
            </p>
            <p className="mt-5 text-lg leading-8 text-[#39413c] dark:text-[#d7dad6]">
              The findings were more nuanced than &quot;make everything consistent.&quot; Mirroring
              seemed more appropriate for top-level folders, while people still needed
              flexibility lower down. The thesis framed that as a trade-off between
              organizational consistency and organizational flexibility.
            </p>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#4c554f] dark:text-[#c9cdc8]">
              {relevance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#e9dfd1] px-5 py-8 dark:bg-[#1c211d] sm:px-8">
          <h2 className="text-3xl font-semibold">Read the thesis</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#4c554f] dark:text-[#c9cdc8]">
            The thesis repository includes the full 2004 thesis and the CHI paper. The work
            is old enough to be historical, but its core concern - helping people make sense
            of information spread across tools - is newly relevant in an AI-shaped product world.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-[#161616] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a13c21] focus-visible:bg-[#a13c21] dark:bg-[#f5f0e8] dark:text-[#111412] dark:hover:bg-[#ffb088] dark:focus-visible:bg-[#ffb088]"
              href="https://github.com/rickschmoo/phd-thesis-cross-tool-pim-2004"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open thesis repository
            </a>
            <Link
              className="rounded-full border border-[#c9c0b3] px-5 py-3 text-sm font-semibold text-[#161616] transition hover:border-[#a13c21] hover:text-[#a13c21] focus-visible:border-[#a13c21] focus-visible:text-[#a13c21] dark:border-[#414840] dark:text-[#f5f0e8] dark:hover:border-[#ffb088] dark:hover:text-[#ffb088] dark:focus-visible:border-[#ffb088] dark:focus-visible:text-[#ffb088]"
              href="/"
            >
              Back to homepage
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

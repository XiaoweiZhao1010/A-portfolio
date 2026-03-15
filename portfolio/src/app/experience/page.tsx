export const metadata = {
  title: "Experience | Xiaowei Zhao",
  description: "Professional experience and work history of Xiaowei Zhao",
};

interface ExperienceBlock {
  title: string;
  company: string;
  location: string;
  period: string;
  type?: string;
  bullets: string[];
}

const experiences: ExperienceBlock[] = [
  {
    title: "Full-time Learning & Development",
    company: "Independent",
    location: "Remote",
    period: "Oct 2023 – Present",
    bullets: [
      "Self-studying front-end development: HTML, CSS, JavaScript, and React",
      "Building personal projects including a notes app and interactive educational tools",
      "Exploring full-stack development with Node.js, SQL, and backend integration",
      "Following structured learning paths via CS50, Udemy, and real-world practice",
    ],
  },
  {
    title: "Integration Engineer",
    company: "Ezugi",
    location: "Remote, Cluj Romania",
    period: "Jan 2023 - Sep 2023 · 9 mos",
    type: "Full-time",
    bullets: [
      "Led integration tasks and managed multiple projects simultaneously",
      "Worked extensively with APIs, MySQL, Linux environments, and Web Services",
      "Conducted UAT and provided structured feedback to application owners",
      "Created and executed test plans, managed software issue and enhancement tracking",
      "Collaborated with remote teams using excellent communication skills",
      "Supported client-facing discussions and technical insight",
    ],
  },
  {
    title: "Chinese Localization Test Technician",
    company: "Ivanti",
    location: "Cluj, Romania",
    period: "Aug 2022 - Jan 2023 · 6 mos",
    type: "Full-time",
    bullets: [
      "Performed QA for CHS and CHT content: UI, URLs, EULA",
      "Developed and managed localization test cases",
      "Performed linguistic and functional testing across cloud and local installs",
      "Tracked localization bugs and collaborated with engineering teams",
      "Tested on Windows OS, iOS, macOS, and VM environments",
    ],
  },
  {
    title: "Localization Specialist",
    company: "Quantic Lab",
    location: "Cluj, Romania",
    period: "Feb 2021 - Aug 2022 · 1 yr 7 mos",
    type: "Full-time",
    bullets: [
      "Performed localization QA for gaming platforms and software",
      "Proofread and translated English to Simplified and Traditional Chinese",
      "Collaborated closely with all teams involved in projects",
      "Ensured correct and full localization before market release",
    ],
  },
];

function ExperienceCard({ exp }: { exp: ExperienceBlock }) {
  return (
    <article className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-sm transition-all hover:border-accent/30 hover:shadow-lg sm:p-8">
      <header>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {exp.title}
            </h2>
            <p className="mt-1 font-medium text-[var(--foreground)]/80">
              {exp.company}
              {exp.type && (
                <span className="ml-2 text-sm font-normal text-[var(--muted)]">
                  · {exp.type}
                </span>
              )}
            </p>
          </div>
          <p className="shrink-0 text-sm text-[var(--muted)] sm:text-right">
            {exp.period}
            <span className="text-[var(--muted)]/70"> · {exp.location}</span>
          </p>
        </div>
      </header>
      <ul className="mt-6 list-outside list-disc space-y-2 pl-6 text-[var(--foreground)]/85 marker:text-accent [&>li]:pl-1">
        {exp.bullets.map((bullet) => (
          <li key={bullet} className="leading-relaxed">
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <header>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--foreground)]">
          Professional Experience
        </h1>
        <p className="mt-3 text-lg text-[var(--muted)]">
          From localization and QA to integration engineering—now building toward
          full-stack development.
        </p>
      </header>
      <div className="mt-12 space-y-6">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.title + exp.company} exp={exp} />
        ))}
      </div>
    </main>
  );
}

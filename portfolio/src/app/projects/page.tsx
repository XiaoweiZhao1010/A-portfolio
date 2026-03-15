import type { Metadata } from "next";
import { socialLinks } from "@/data/connectData";

export const metadata: Metadata = {
  title: "Projects | Xiaowei Zhao",
  description:
    "Personal projects by Xiaowei Zhao — notes app, educational tools, and full-stack experiments.",
};

const projects = [
  {
    title: "Carmina's Magical World",
    description:
      "A whimsical multi-page site featuring interests, artworks, and kindergarten memories. Built with React and deployed on Netlify.",
    tags: ["React", "Vercel", "Tailwind CSS","TypeScript", "Next.js"],
    href: "https://carminaportfolio-hhb3.vercel.app/",
    status: "Live",
  },
  {
    title: "WEISTOCK",
    description:
      "A stock dashboard application with data visualization and tracking. Built with React and deployed on AWS Amplify.",
    tags: ["React", "AWS Amplify"],
    href: "https://main.d1al0xg5znxmqn.amplifyapp.com/dashboard",
    status: "Live",
  },
  {
    title: "My Fav Note App",
    description:
      "A personal note-taking application built with Next.js. Features a clean UI for creating and managing notes.",
    tags: ["Next.js", "React", "Vercel"],
    href: "https://noteappnextjs.vercel.app/notes",
    status: "Live",
  },
  {
    title: "React Meetups",
    description:
      "A meetup management app with add/edit functionality. Create meetups with title, image, address, and description. Built with Next.js Pages Router.",
    tags: ["Next.js", "React", "Vercel"],
    href: "https://nextjspagesrouterapp.vercel.app/new-meetup",
    status: "Live",
  },
  {
    title: "React Investment Calculator",
    description:
      "An interactive calculator for projecting investment growth over time. Demonstrates React state management and form handling.",
    tags: ["React", "Netlify"],
    href: "https://reactinvestmentcalculatorwei.netlify.app/",
    status: "Live",
  },
 
  {
    title: "React Tic-Tac-Toe",
    description:
      "A hand-drawn style Tic-Tac-Toe game built with React. Classic gameplay with a distinctive visual design.",
    tags: ["React", "Netlify"],
    href: "https://tictactoewei.netlify.app/",
    status: "Live",
  },
  
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--foreground)]">
        Projects
      </h1>
      <p className="mt-4 text-lg text-[var(--muted)]">
        Personal projects and learning experiments.
      </p>

      <div className="mt-12 space-y-8">
        {projects.map((project, i) => (
          <article
            key={project.title}
            className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-sm transition-all hover:border-[var(--accent)]/30 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-[var(--foreground)]">
              {project.title}
            </h2>
            <p className="mt-3 text-[var(--muted)]">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[var(--card-border)] px-2 py-1 text-sm text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              View project
              <span>→</span>
            </a>
          </article>
        ))}
      </div>

      <p className="mt-12 text-center text-sm text-[var(--muted)]">
        More projects coming as I continue learning. Check my{" "}
        <a
          href={socialLinks.find((l) => l.label === "GitHub")?.href ?? "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent)] hover:underline"
        >
          GitHub
        </a>{" "}
        for updates.
      </p>
    </div>
  );
}

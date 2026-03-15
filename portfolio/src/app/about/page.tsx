export const metadata = {
  title: "About | Xiaowei Zhao",
  description: "Learn more about Xiaowei Zhao - Front-end and Full Stack Engineer",
};

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">
        About Me
      </h1>
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-foreground/90">
        <p>
          I&apos;m Xiaowei—a front-end engineer and aspiring full-stack developer with
          a background in localization, QA, and integration engineering. I
          bring fluency in both Chinese and English, along with experience
          working across distributed, remote teams.
        </p>
        <p>
          After roles at Ezugi, Ivanti, and Quantic Lab, I&apos;ve shifted focus to
          software development. I&apos;m actively building with React, Node.js,
          and modern web technologies—combining hands-on project work with
          structured learning through CS50, Udemy, and real-world practice.
        </p>
        <p>
          I love creating clear, accessible interfaces and clean code. When
          I&apos;m not coding, you&apos;ll find me exploring new tools, tinkering with
          side projects, or improving my craft.
        </p>
        <div className="pt-4">
          <h2 className="mb-4 font-display text-xl font-semibold text-foreground">
            What I&apos;m Working On
          </h2>
          <ul className="space-y-2 text-foreground/90">
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              Front-end: React, TypeScript, Next.js
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              Backend: Node.js, PostgreSQL, APIs
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">•</span>
              Tools: Git, testing, CI/CD basics
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}

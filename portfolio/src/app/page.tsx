import Link from "next/link";
import HeroPhoto from "@/components/HeroPhoto";

export default function Home() {
  const highlights = [
    "Front-end Engineer",
    "Full Stack Web Developer",
    "Life-long Learner",
    "Native Chinese Speaker",
    "Fluent English",
  ];

  return (
    <main className="relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Xiaowei Zhao
            </h1>
            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <li
                  key={item}
                  className="text-lg font-medium text-foreground/90 sm:text-xl"
                  style={{ animationDelay: `${i * 50}ms` } as React.CSSProperties}
                >
                  <span className="mr-2 text-accent">→</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent/90 hover:shadow-accent/30 hover:-translate-y-0.5"
              >
                Learn More
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-accent/30 bg-[var(--card)] px-6 py-3 font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/5"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/20 to-terracotta/20 blur-xl" />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/50">
                <HeroPhoto />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

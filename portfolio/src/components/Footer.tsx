import Link from "next/link";
import { socialLinks } from "@/data/connectData";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--card-border)] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Xiaowei Zhao. All rights reserved.
        </p>
        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

import { contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-container-lowest py-12 sm:py-16">
      <div className="mx-auto flex max-w-container flex-col items-center justify-center gap-3 px-5 sm:px-gutter">
        <div className="font-display text-sm font-bold text-on-surface">
          Abhinav
        </div>
        <p className="text-center text-sm text-on-surface-variant">
          Startup operator · Product builder · Gurugram
        </p>
        <a
          href={`mailto:${contact.email}`}
          className="text-xs text-outline transition-colors hover:text-accent"
        >
          {contact.email}
        </a>
        <p className="text-center text-xs text-outline">
          © {new Date().getFullYear()} Abhinav
        </p>
      </div>
    </footer>
  );
}

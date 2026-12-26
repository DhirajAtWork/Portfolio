export default function Footer() {
  return (
    <footer className="w-full bg-obsidian px-5 pb-8 pt-4 text-bone sm:px-8 sm:pb-10 lg:px-14">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 sm:gap-5">
        <div
          className="h-px w-full bg-gradient-to-r from-crimson via-bone/15 to-bone/10"
          aria-hidden="true"
        />

        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center md:gap-8">
          <p className="m-0 font-mono text-xs leading-relaxed tracking-wide text-zinc-300 sm:text-sm">
            <span className="mr-2 inline-block bg-crimson px-2 py-0.5 text-bone">
              STACK //
            </span>
            React 19 • Node.js • MongoDB • Tailwind
          </p>

          <p className="m-0 font-mono text-[11px] tracking-[0.08em] text-zinc-400 sm:text-xs">
            &copy; 2026 Dhiraj Atal
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a
              href="https://github.com/DhirajAtWork"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] tracking-[0.1em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:text-bone sm:text-xs"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/dhiraj-atal-864869260/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] tracking-[0.1em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:text-bone sm:text-xs"
            >
              LinkedIn
            </a>
            <a
              href="mailto:dheerajatal3806@gmail.com"
              className="font-mono text-[11px] tracking-[0.1em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:text-bone sm:text-xs"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-nav-item', {
        y: -14,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
      })
        .from(
          '.hero-line-inner',
          {
            yPercent: 110,
            duration: 1.05,
            stagger: 0.1,
          },
          '-=0.35'
        )
        .from(
          '.hero-meta-item',
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
          },
          '-=0.55'
        )
        .from(
          '.hero-avatar-wrap',
          {
            x: 24,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.65'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-svh w-full overflow-hidden bg-obsidian text-bone"
    >
      <HeroCanvas />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-10 px-5 py-5 sm:gap-12 sm:px-8 sm:py-6 lg:px-14 lg:py-8">
        <header className="flex items-center justify-between gap-4 border-b border-bone/10 pb-4 sm:pb-5">
          <a
            href="#top"
            className="hero-nav-item inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-bone uppercase no-underline sm:text-xs"
          >
            <span
              className="h-2 w-2 rounded-full bg-crimson ring-4 ring-crimson/35"
              aria-hidden="true"
            />
            <span>DHIRAJ ATAL</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-7 lg:gap-9">
            <a
              href="#work"
              className="hero-nav-item font-mono text-[11px] tracking-[0.12em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:text-bone sm:text-xs"
            >
              Work
            </a>
            <a
              href="#about"
              className="hero-nav-item font-mono text-[11px] tracking-[0.12em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:text-bone sm:text-xs"
            >
              About
            </a>
            <a
              href="#contact"
              className="hero-nav-item font-mono text-[11px] tracking-[0.12em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:text-bone sm:text-xs"
            >
              Contact
            </a>
          </nav>
        </header>

        <div className="my-auto grid grid-cols-1 items-center gap-10 py-4 sm:py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
          <div className="lg:col-span-8">
            <p className="hero-meta-item mb-4 font-mono text-xs leading-relaxed tracking-wide text-zinc-300 uppercase sm:mb-6 sm:text-sm">
              AVAILABLE FOR FREELANCE &amp; WEB DEV PROJECTS • SURAT, INDIA
            </p>

            <h1 className="font-display text-[clamp(2.2rem,5.4vw,4.75rem)] font-bold leading-tight tracking-tight text-bone">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">I build fast,</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">
                  <span className="inline-block border-b-2 border-crimson bg-crimson/35 px-1.5 text-bone">
                    scalable
                  </span>{' '}
                  web apps
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">that turn ideas into reality.</span>
              </span>
            </h1>

            <p className="hero-meta-item mt-6 max-w-[56ch] text-sm font-normal leading-relaxed text-zinc-300 sm:mt-7 sm:text-base lg:text-lg">
              Hi, I&apos;m <strong className="font-semibold text-bone">Dhiraj Atal</strong> — a
              Computer Engineering student and full-stack developer specializing in React,
              Node.js, MongoDB, and GenAI integrations. From responsive UIs to complete SaaS
              backends, I ship production-ready software.
            </p>

            <div className="hero-meta-item mt-7 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#work"
                className="group inline-flex w-full items-center justify-center gap-3 border border-crimson bg-crimson px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#ece7e1] uppercase no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-dark hover:bg-crimson-dark hover:text-white sm:w-auto"
              >
                <span>View My Work</span>
                <span
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                >
                  ↓
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center border border-bone/15 bg-transparent px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-bone uppercase no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-bone hover:bg-bone/5 sm:w-auto"
              >
                Hire Me
              </a>

              <a
                href="/Dhiraj_Atal_Resume.pdf"
                download="Dhiraj_Atal_Resume.pdf"
                className="border-b border-transparent px-1 py-2 font-mono text-xs tracking-[0.1em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:border-crimson hover:text-bone"
              >
                Download Resume ↗
              </a>
            </div>
          </div>

          <div className="hero-avatar-wrap hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="relative w-full max-w-[340px] border border-bone/10 bg-[#0a090b]/80 p-5">
              <span
                className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-crimson"
                aria-hidden="true"
              />
              <span
                className="absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-crimson"
                aria-hidden="true"
              />

              <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-widest text-zinc-400">
                <span>DHEERAJ</span>
                <span className="text-zinc-300">SURAT, IN</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden border border-bone/10 bg-obsidian">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(77,6,19,0.45),transparent_70%)]"
                  aria-hidden="true"
                />
                <svg
                  viewBox="0 0 320 400"
                  className="relative h-full w-full"
                  role="img"
                  aria-label="Stylized illustration of Dheeraj Atal wearing glasses and a dark crimson hoodie"
                >
                  {/* Shoulders & Dark Crimson Open Hoodie */}
                  <path
                    d="M36 400 C40 314, 88 282, 160 282 C232 282, 280 314, 284 400 Z"
                    fill="#4D0613"
                  />
                  {/* Off-white T-shirt */}
                  <path
                    d="M114 284 L134 400 L186 400 L206 284 C190 280, 175 278, 160 278 C145 278, 130 280, 114 284 Z"
                    fill="#ECE7E1"
                  />
                  {/* Hoodie lapels */}
                  <path
                    d="M104 286 C118 320, 126 360, 130 400 L114 400 C108 358, 98 322, 86 294 Z"
                    fill="#2C020A"
                  />
                  <path
                    d="M216 286 C202 320, 194 360, 190 400 L206 400 C212 358, 222 322, 234 294 Z"
                    fill="#2C020A"
                  />
                  {/* Neck */}
                  <path
                    d="M134 244 L134 294 C134 306, 186 306, 186 294 L186 244 Z"
                    fill="#C5936E"
                  />
                  <path
                    d="M134 248 C148 264, 172 264, 186 248 L186 266 C168 276, 152 276, 134 266 Z"
                    fill="#9E6E4C"
                  />
                  {/* Ears */}
                  <ellipse cx="94" cy="186" rx="11" ry="19" fill="#C5936E" />
                  <ellipse cx="226" cy="186" rx="11" ry="19" fill="#C5936E" />
                  {/* Head (fuller natural proportions) */}
                  <path
                    d="M96 164 C96 106, 224 106, 224 164 L222 206 C220 246, 192 268, 160 268 C128 268, 100 246, 98 206 Z"
                    fill="#D4A37E"
                  />
                  {/* Curly textured dark hair */}
                  <g fill="#141316">
                    {/* Base hair volume & sideburns */}
                    <path d="M92 174 C88 144, 92 114, 108 98 C126 76, 194 76, 212 98 C228 114, 232 144, 226 174 C222 150, 214 132, 198 124 C174 114, 146 114, 122 124 C106 132, 98 150, 92 174 Z" />
                    {/* Curl clusters across top & crown */}
                    <circle cx="114" cy="102" r="20" />
                    <circle cx="136" cy="86" r="23" />
                    <circle cx="164" cy="80" r="25" />
                    <circle cx="192" cy="88" r="23" />
                    <circle cx="212" cy="106" r="19" />
                    <circle cx="98" cy="126" r="15" />
                    <circle cx="222" cy="128" r="15" />
                  </g>
                  {/* Subtle curl highlights */}
                  <g fill="#1F1D23">
                    <circle cx="138" cy="88" r="12" />
                    <circle cx="166" cy="82" r="13" />
                    <circle cx="192" cy="90" r="11" />
                    <circle cx="116" cy="104" r="10" />
                  </g>
                  {/* Full connected beard */}
                  <path
                    d="M97 186 C97 224, 114 268, 160 268 C206 268, 223 224, 223 186 C219 204, 206 214, 192 214 C180 214, 172 208, 160 208 C148 208, 140 214, 128 214 C114 214, 101 204, 97 186 Z"
                    fill="#18161A"
                    opacity="0.92"
                  />
                  {/* Cheek/chin skin opening around mouth */}
                  <path
                    d="M138 212 C146 208, 174 208, 182 212 C184 222, 176 232, 160 232 C144 232, 136 222, 138 212 Z"
                    fill="#D4A37E"
                  />
                  {/* Mustache */}
                  <path
                    d="M135 212 C144 204, 154 206, 160 209 C166 206, 176 204, 185 212 C176 214, 168 213, 160 212 C152 213, 144 214, 135 212 Z"
                    fill="#141316"
                  />
                  {/* Subtle closed mouth */}
                  <path
                    d="M148 220 Q160 225 172 220"
                    stroke="#8F5E42"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Eyebrows */}
                  <path
                    d="M114 150 Q132 144 150 150"
                    stroke="#141316"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M170 150 Q188 144 206 150"
                    stroke="#141316"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Eyes */}
                  <circle cx="132" cy="172" r="4.5" fill="#141316" />
                  <circle cx="188" cy="172" r="4.5" fill="#141316" />
                  {/* Nose */}
                  <path
                    d="M160 172 L156 196 C158 199, 164 199, 166 196"
                    stroke="#A67454"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  {/* Thick black wayfarer glasses */}
                  <rect
                    x="105"
                    y="155"
                    width="49"
                    height="35"
                    rx="7"
                    fill="rgba(236, 231, 225, 0.05)"
                    stroke="#111013"
                    strokeWidth="5.5"
                  />
                  <rect
                    x="166"
                    y="155"
                    width="49"
                    height="35"
                    rx="7"
                    fill="rgba(236, 231, 225, 0.05)"
                    stroke="#111013"
                    strokeWidth="5.5"
                  />
                  <rect
                    x="105"
                    y="155"
                    width="49"
                    height="35"
                    rx="7"
                    fill="none"
                    stroke="rgba(236, 231, 225, 0.25)"
                    strokeWidth="1"
                  />
                  <rect
                    x="166"
                    y="155"
                    width="49"
                    height="35"
                    rx="7"
                    fill="none"
                    stroke="rgba(236, 231, 225, 0.25)"
                    strokeWidth="1"
                  />
                  <path
                    d="M154 169 Q160 166 166 169"
                    stroke="#111013"
                    strokeWidth="5"
                    fill="none"
                  />
                  <line
                    x1="96"
                    y1="166"
                    x2="105"
                    y2="168"
                    stroke="#111013"
                    strokeWidth="4.5"
                  />
                  <line
                    x1="215"
                    y1="168"
                    x2="224"
                    y2="166"
                    stroke="#111013"
                    strokeWidth="4.5"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

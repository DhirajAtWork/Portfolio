import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    step: '01',
    phase: 'Discovery',
    deliverable: 'Scope & Timeline',
    summary: 'Quick chat on goals, features, and timeline.',
    detail:
      'We align on core user flows, technical stack, and milestones before writing a single line of code.',
  },
  {
    step: '02',
    phase: 'Design & Build',
    deliverable: 'UI + Scalable API',
    summary: 'Clean UI + scalable backend with regular updates.',
    detail:
      'Iterative full-stack development across React, Node.js, and MongoDB with live preview links along the way.',
  },
  {
    step: '03',
    phase: 'Launch & Support',
    deliverable: 'Deploy & Handover',
    summary: 'Deployment on Vercel/Render and smooth handover.',
    detail:
      'Production deployment, environment setup, performance checks, and clean repository documentation.',
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-track-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-pipeline',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.process-step', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-pipeline',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="w-full border-t border-bone/10 bg-obsidian px-5 py-20 text-bone sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-block border-l-2 border-crimson bg-crimson-dark/60 px-2.5 py-1 font-mono text-xs tracking-wide text-bone uppercase sm:text-sm">
              04 / MY PROCESS
            </p>
            <h2 className="m-0 font-display text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              From idea to production.
            </h2>
          </div>

          <p className="m-0 max-w-md text-sm font-normal leading-relaxed text-zinc-300 sm:text-base">
            A straightforward, transparent pipeline designed to ship fast without
            surprises.
          </p>
        </div>

        <div className="process-pipeline relative">
          {/* Desktop Horizontal Pipeline Track */}
          <div
            className="pointer-events-none absolute top-5 right-0 left-0 hidden h-px bg-bone/15 lg:block"
            aria-hidden="true"
          >
            <div className="process-track-fill h-full w-full bg-gradient-to-r from-crimson via-crimson to-bone/20" />
          </div>

          <div className="grid grid-cols-1 gap-8 border-l border-bone/15 pl-6 sm:pl-8 lg:grid-cols-3 lg:gap-10 lg:border-l-0 lg:pl-0">
            {STEPS.map((item) => (
              <article key={item.step} className="process-step group relative">
                {/* Mobile/Tablet Vertical Node */}
                <span
                  className="absolute top-1.5 -left-[29px] h-3 w-3 border border-crimson bg-obsidian transition-colors duration-200 group-hover:bg-crimson sm:-left-[37px] lg:hidden"
                  aria-hidden="true"
                />

                {/* Desktop Horizontal Node */}
                <div className="mb-6 hidden items-center gap-3 lg:flex">
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center border border-crimson bg-obsidian font-mono text-xs font-semibold tracking-wider text-bone transition-colors duration-200 group-hover:bg-crimson group-hover:text-white">
                    {item.step}
                  </span>
                  <span className="bg-obsidian px-2 font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                    {item.deliverable}
                  </span>
                </div>

                {/* Step Content */}
                <div className="border border-bone/10 bg-[#0a090b] p-6 transition-colors duration-200 group-hover:border-crimson/70 sm:p-7">
                  <div className="mb-3 flex items-center justify-between lg:hidden">
                    <span className="font-mono text-xs tracking-widest text-zinc-400 uppercase">
                      STEP {item.step}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                      {item.deliverable}
                    </span>
                  </div>

                  <h3 className="m-0 font-display text-xl font-bold tracking-tight text-bone sm:text-2xl">
                    {item.phase}
                  </h3>

                  <p className="mt-2.5 mb-0 text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
                    {item.summary}
                  </p>

                  <p className="mt-4 mb-0 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

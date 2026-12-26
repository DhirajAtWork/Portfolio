import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: '01',
    title: 'Project Vault',
    category: 'Full-Stack • MERN',
    description: 'Automated container builds, security scans, and verified project proof.',
    image: '/images/project-vault.png',
    github: 'https://github.com/DhirajAtWork/Project-Vault-v2',
    live: 'https://project-vault-iota.vercel.app/',
  },
  {
    id: '02',
    title: 'Jobify',
    category: 'SaaS • React & Node.js',
    description: 'Full-stack job application tracker with analytics, filters, and auth.',
    image: '/images/jobify.png',
    github: 'https://github.com/DhirajAtWork/Jobify_MERN',
    live: 'https://jobify-mern-lac.vercel.app/',
  },
  {
    id: '03',
    title: 'Forever E-Commerce',
    category: 'Commerce • MongoDB & Express',
    description: 'End-to-end storefront with cart state, checkout flow, and admin panel.',
    image: '/images/forever.jpg',
    github: 'https://github.com/DhirajAtWork/ForeverFullStack',
    live: 'https://forever-full-stack-jycy.vercel.app/',
  },
  {
    id: '04',
    title: 'Brainwave',
    category: 'Frontend • React & Tailwind',
    description: 'Modern AI chat interface with bento layouts and parallax UI.',
    image: '/images/brainwave.png',
    github: 'https://github.com/DhirajAtWork/BrainwaveFrontend',
    live: 'https://brainwave-frontend-zeta.vercel.app/',
  },
  {
    id: '05',
    title: 'CarRental',
    category: 'Full-Stack • MERN',
    description: 'Full-stack vehicle browsing and date-based rental booking platform.',
    image: '/images/carrental.jpg',
    github: 'https://github.com/DhirajAtWork/CarRental',
    live: 'https://carrentalfrontend-drab.vercel.app/',
  },
  {
    id: '06',
    title: 'MedBook',
    category: 'Healthcare • MERN',
    description: 'Doctor appointment booking platform with specialist slots and admin portal.',
    image: '/images/medbook.jpg',
    github: 'https://github.com/DhirajAtWork/MedBook',
    live: 'https://medbookfrontend.vercel.app/',
  },
  {
    id: '07',
    title: 'Netflix Clone',
    category: 'Frontend • React & UI',
    description: 'Responsive streaming landing interface with hero banner and row layouts.',
    image: '/images/netflix-clone.jpg',
    github: 'https://github.com/DhirajAtWork/netfixClone',
    live: 'https://netfixclone-omega.vercel.app/',
  },
  {
    id: '08',
    title: 'Calculator',
    category: 'Frontend • JS & Theme UI',
    description: 'Clean dual-theme calculator web app with light and dark mode toggle.',
    image: '/images/calculator.png',
    github: 'https://github.com/DhirajAtWork/Calculator',
    live: 'https://calculator-iota-blush.vercel.app/',
  },
  {
    id: '09',
    title: 'InterviewAI',
    category: 'GenAI • MERN & Resume Prep',
    description: 'AI-powered interview plan generator using job descriptions and resumes.',
    image: '/images/interviewai.png',
    github: 'https://github.com/DhirajAtWork/genAIProject',
    live: 'https://frontend-omega-ten-6gjazo0gx0.vercel.app/login',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-header-item', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.project-card', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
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
      id="work"
      className="w-full bg-obsidian px-5 py-20 text-bone sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end">
          <div>
            <p className="project-header-item mb-3 inline-block border-l-2 border-crimson bg-crimson-dark/60 px-2.5 py-1 font-mono text-xs tracking-wide text-bone uppercase sm:text-sm">
              02 / SELECTED WORK
            </p>
            <h2 className="project-header-item m-0 font-display text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
          </div>

          <p className="project-header-item m-0 max-w-md text-sm font-normal leading-relaxed text-zinc-300 sm:text-base">
            Production-ready web applications engineered with clean architecture,
            responsive interfaces, and scalable backends.
          </p>
        </div>

        <div className="projects-grid grid grid-cols-1 border-t border-l border-bone/10 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-card group flex flex-col justify-between border-r border-b border-bone/10 bg-obsidian p-5 transition-colors duration-300 hover:bg-white/[0.02] sm:p-6"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-bone/10 bg-[#0b0a0c]">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20"
                        aria-hidden="true"
                      />
                      <span className="absolute top-3 left-3 bg-obsidian/80 px-2 py-0.5 font-mono text-[11px] tracking-widest text-zinc-200 backdrop-blur-xs">
                        {project.id}
                      </span>
                    </>
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(113,10,29,0.28),transparent_60%)] transition-transform duration-500 group-hover:scale-105"
                        aria-hidden="true"
                      />
                      <div className="relative flex h-full w-full flex-col justify-between p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] tracking-widest text-zinc-400">
                            {project.id}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
                        </div>
                        <p className="m-0 max-w-[30ch] text-xs leading-relaxed text-zinc-300 sm:text-sm">
                          {project.description}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="m-0 truncate font-display text-lg font-semibold tracking-tight text-bone sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 mb-0 font-mono text-xs tracking-wide text-zinc-300">
                    {project.category}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1.5 border border-bone/20 bg-transparent px-3 py-1.5 font-mono text-[11px] tracking-wider text-zinc-200 uppercase no-underline transition-colors duration-200 hover:border-bone hover:text-bone"
                  >
                    <span>GitHub</span>
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live preview`}
                    className="inline-flex items-center gap-1 border border-crimson bg-crimson px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#ece7e1] uppercase no-underline transition-colors duration-200 hover:border-crimson-dark hover:bg-crimson-dark hover:text-white"
                  >
                    <span>Live</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

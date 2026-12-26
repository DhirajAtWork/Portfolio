import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    index: '01',
    label: 'Education',
    value: 'B.Tech in Computer Engineering, UVPCE, Ganpat University (8.97 CGPA)',
  },
  {
    index: '02',
    label: 'Core Focus',
    value: 'Full-Stack MERN Apps, Responsive UIs, & GenAI Integrations',
  },
  {
    index: '03',
    label: 'Location',
    value: 'Surat, Gujarat, India (Available for remote & freelance projects)',
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full border-t border-bone/10 bg-obsidian px-5 py-20 text-bone sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="about-reveal mb-4 inline-block border-l-2 border-crimson bg-crimson-dark/60 px-2.5 py-1 font-mono text-xs tracking-wide text-bone uppercase sm:text-sm">
              03 / ABOUT ME
            </p>

            <h2 className="about-reveal m-0 font-display text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              Building clean, scalable web apps from Surat to the world.
            </h2>

            <div className="about-reveal mt-6 space-y-4 text-sm font-normal leading-relaxed text-zinc-300 sm:text-base lg:text-lg">
              <p className="m-0">
                Hi, I&apos;m{' '}
                <strong className="font-semibold text-bone">Dhiraj Rajesh Atal</strong>, a{' '}
                <strong className="font-semibold text-bone">
                  B.Tech Computer Engineering student
                </strong>{' '}
                at{' '}
                <strong className="font-semibold text-bone">
                  U.V. Patel College of Engineering (UVPCE), Ganpat University
                </strong>{' '}
                (8.97 CGPA) and a full-stack web developer based in Surat, Gujarat.
              </p>
              <p className="m-0">
                I specialize in the{' '}
                <strong className="font-semibold text-bone">MERN stack</strong>—React 19,
                Node.js, Express.js, and MongoDB—paired with modern tools like{' '}
                <strong className="font-semibold text-bone">Tailwind CSS v4</strong> and{' '}
                <strong className="font-semibold text-bone">TanStack React Query</strong>.
                Whether it&apos;s shipping a responsive frontend, designing secure REST
                APIs with JWT and OAuth, or integrating payment gateways like Stripe and
                Razorpay, I focus on turning real-world ideas into fast, production-ready
                applications.
              </p>
            </div>

            <div className="about-reveal mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <a
                href="/Dhiraj_Atal_Resume.pdf"
                download="Dhiraj_Atal_Resume.pdf"
                className="inline-flex w-full items-center justify-center border border-crimson bg-crimson px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#ece7e1] uppercase no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-dark hover:bg-crimson-dark hover:text-white sm:w-auto"
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="border-b border-transparent px-1 py-2 font-mono text-xs tracking-[0.1em] text-zinc-300 uppercase no-underline transition-colors duration-200 hover:border-crimson hover:text-bone"
              >
                Let&apos;s work together →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-10">
            <div className="about-reveal grid grid-cols-1 border-t border-l border-bone/10">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.index}
                  className="border-r border-b border-bone/10 bg-obsidian p-5 transition-colors duration-200 hover:bg-white/[0.02]"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-wider text-bone uppercase">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-widest text-zinc-400">
                      {item.index}
                    </span>
                  </div>
                  <p className="m-0 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

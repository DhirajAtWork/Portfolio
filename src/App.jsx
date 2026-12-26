import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeLamp from './components/ThemeLamp';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-bone">
      <ThemeLamp />
      <main>
        <Hero />
        <Projects />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

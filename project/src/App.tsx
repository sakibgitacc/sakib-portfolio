import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ArrowRight, Code2, Award, Briefcase, GraduationCap } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a0f1e] text-gray-100">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0f1e]/95 backdrop-blur-md shadow-lg shadow-cyan-500/5' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">
              <span className="text-white">Sakib</span>
              <span className="text-cyan-400"> Attar</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Home</a>
              <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">About</a>
              <a href="#experience" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Experience</a>
              <a href="#projects" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Projects</a>
              <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Contact</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com/sakibgitacc" target="_blank" rel="noopener noreferrer"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/sakibattar" target="_blank" rel="noopener noreferrer"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      <footer className="bg-[#070b14] border-t border-cyan-900/20 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">Built with React & Tailwind CSS</p>
          <p className="text-gray-500 text-sm mt-2">Sakib Attar - Full Stack Developer</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

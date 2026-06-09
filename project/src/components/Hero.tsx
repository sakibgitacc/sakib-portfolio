import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = `// 👋 About Me
Name: Sakib Attar
Role: Full Stack Developer | AI/ML Enthusiast
Location: Pune, India
Experience: Building scalable web & Android apps
Passionate: Seamless UI/UX & problem solving

// 📇 Contact Information
Email: sakib.attar.tech@gmail.com
Phone: +91 8530493687
LinkedIn: linkedin.com/in/sakibattar
GitHub: github.com/sakibgitacc\n\n`; // Added \n\n for spacing between repeats

  useEffect(() => {
    let index = 0;
    let text = '';
    const timer = setInterval(() => {
      text += fullText[index];
      setTypedText(text);
      index++;
      if (index === fullText.length) {
        index = 0;  // reset index to repeat
        text = '';  // clear text to start typing again
      }
    }, 50); // typing speed
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-black/90">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
                Unlock Your{' '}
                <span className="inline-block bg-clip-text text-transparent 
                                 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500 
                                 animate-pulse">
                  coding potential
                  <span className="animate-blink">|</span>
                </span>
                <br />
                <span className="text-white">with innovative solutions</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                Full Stack Developer specializing in building scalable web applications
                and Android solutions. Passionate about creating seamless user experiences
                and solving complex technical challenges.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/50 hover:scale-105"
              >
                View Projects
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                  size={20}
                />
              </a>

              <a
                href="#contact"
                className="px-8 py-4 bg-gray-800/50 border border-gray-700 text-gray-100 font-semibold rounded-lg transition-all duration-300 hover:bg-gray-700/50 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105"
              >
                Get in Touch
              </a>

              <a
                href="/resume/SakibAttar_Resume.pdf"
                download
                className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/50 hover:scale-105"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Glass Code Block with Video Background */}
          <div className="relative animate-slide-in">
            <div className="relative card min-h-[450px] p-6 overflow-hidden">
              <video
                className="absolute inset-0 w-full h-full object-cover z-0 rounded-2xl"
                autoPlay
                loop
                muted
                playsInline
              >
                <source
                  src="https://cdn.pixabay.com/video/2016/08/22/4733-179738669_large.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <pre className="relative z-10 font-mono text-lg text-cyan-400 whitespace-pre-wrap break-words">
                {typedText}
                <span className="animate-blink text-white">|</span>
              </pre>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          * { box-sizing: border-box; margin: 0; padding: 0; font-family: "Nunito", sans-serif; }
          pre::-webkit-scrollbar { display: none; }
          pre { -ms-overflow-style: none; scrollbar-width: none; }

          .card {
            width: 100%;
            background: rgba(255, 255, 255, 0.15);
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border: 1px solid rgba(255, 255, 255, 0.18);
            border-radius: 1rem;
            color: whitesmoke;
            position: relative;
            overflow: hidden;
          }

          @keyframes fade-up { 0% { opacity:0; transform:translateY(20px);} 100%{opacity:1; transform:translateY(0);} }
          .animate-fade-in { animation: fade-up 1s ease forwards; }

          @keyframes slide-in { 0% {opacity:0; transform:translateX(50px);} 100% {opacity:1; transform:translateX(0);} }
          .animate-slide-in { animation: slide-in 1s ease forwards; }

          @keyframes blink {0%,50%,100%{opacity:1;} 25%,75%{opacity:0;}}
          .animate-blink { animation: blink 1s step-start infinite; }
        `}
      </style>
    </section>
  );
};

export default Hero;

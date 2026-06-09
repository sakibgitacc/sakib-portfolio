import { Code2, Database, Smartphone } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-black">
      <div className="container mx-auto px-6 py-24">
        {/* ================= START CODING SECTION ================= */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Start <span className="text-cyan-400">coding in seconds</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Go ahead, give it a try. A hands-on learning environment means you'll
            be writing real code from your very first lesson.
          </p>
        </div>

        {/* ================= CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="group bg-gray-900/50 p-8 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105">
            <div className="w-14 h-14 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors duration-300">
              <Code2 className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Full Stack Development</h3>
            <p className="text-gray-300 leading-relaxed">
              Expertise in React.js, Node.js, MongoDB, and modern web technologies.
              Building scalable applications with clean architecture.
            </p>
          </div>

          <div className="group bg-gray-900/50 p-8 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105">
            <div className="w-14 h-14 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors duration-300">
              <Smartphone className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Android Development</h3>
            <p className="text-gray-300 leading-relaxed">
              Native Android apps with Java, offline processing capabilities,
              and innovative solutions for real-world problems.
            </p>
          </div>

          <div className="group bg-gray-900/50 p-8 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105">
            <div className="w-14 h-14 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors duration-300">
              <Database className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">System Design</h3>
            <p className="text-gray-300 leading-relaxed">
              Real-time systems with WebSocket, queue-based architectures,
              and scalable backend solutions.
            </p>
          </div>
        </div>

        {/* ================= UNLOCK THE POWER OF CODE ================= */}
        <div className="relative w-full h-[600px] overflow-hidden rounded-xl shadow-2xl">
          {/* Video background ONLY for this section */}
          <video
            autoPlay
            loop
            muted
            className="absolute top-0 left-0 w-full h-full object-cover"
            src="https://cdn.pixabay.com/video/2016/08/22/4733-179738669_large.mp4"
          ></video>

          {/* Reduced overlay for clearer video */}
          <div className="absolute inset-0 bg-black/10"></div> {/* only 10% black overlay */}

          {/* Text content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-20">
            <h3 className="text-3xl md:text-5xl font-bold mb-4 text-white animate-fade-up">
              Unlock the <span className="text-cyan-400">Power of Code</span>
            </h3>
            <p className="text-gray-200 text-lg max-w-2xl animate-fade-up animate-delay-200">
              Learn to build anything you can imagine
            </p>
          </div>
        </div>
      </div>

      {/* ================= ANIMATIONS CSS ================= */}
      <style>
        {`
          @keyframes fade-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-up { animation: fade-up 1s ease forwards; }
          .animate-delay-200 { animation-delay: 0.2s; }
        `}
      </style>
    </section>
  );
};

export default About;

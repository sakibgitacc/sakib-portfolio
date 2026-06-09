import { ArrowRight } from 'lucide-react';

const projects = [
{
title: 'TEDxDYPDIT',
subtitle: 'Fully Automated Event Management System',
description: 'Paperless end-to-end event management automating registration, UPI payment verification, ticket generation, and QR-based validation. Processed 800+ transactions with real-time WebSocket integration.',
tech: ['Node.js', 'React', 'MongoDB', 'WebSocket', 'Java'],
highlights: ['800+ Transactions', 'Real-time Payment Gateway', 'Automated Ticketing'],
color: 'from-yellow-400 to-yellow-500',
bgColor: 'bg-white',
textColor: 'text-gray-900'
},
{
title: 'Assistify',
subtitle: 'Hybrid Remote Access System',
description: 'Extended SMS-based offline assistant with real-time web dashboard for remote device control. Features AES encryption, battery monitoring, GPS tracking, and secure command execution.',
tech: ['Android SDK', 'Java', 'Node.js', 'React', 'WebSocket'],
highlights: ['Winner at KIT & GPK', 'Offline Capability', 'AES Encryption'],
color: 'from-yellow-400 to-yellow-500',
bgColor: 'bg-white',
textColor: 'text-gray-900'
},
{
title: 'V_PAY',
subtitle: 'Voice Payment Application',
description: 'Voice-enabled payment Android application with fingerprint authentication and secure PHP backend for handling transactions and authentication.',
tech: ['Android Java', 'PHP', 'MySQL', 'REST API'],
highlights: ['Voice Commands', 'Biometric Auth', 'Secure Backend'],
color: 'from-yellow-400 to-yellow-500',
bgColor: 'bg-white',
textColor: 'text-gray-900'
},
{
title: 'Brain Tumor MRI Classification',
subtitle: 'FFT + DCT + DenseNet',
description: 'Developed a Brain Tumor MRI Classification System using FFT, DCT, and DenseNet for enhanced spectral feature extraction and classification.',
tech: ['Python', 'TensorFlow', 'DenseNet', 'FFT', 'DCT'],
highlights: ['Medical AI', 'MRI Analysis', 'Deep Learning'],
color: 'from-yellow-400 to-yellow-500',
bgColor: 'bg-white',
textColor: 'text-gray-900'
},
{
title: 'Deepfake Detection',
subtitle: 'MobileNetV2 + Grad-CAM',
description: 'Developed a Deepfake Image Detection System using MobileNetV2 and transfer learning with Grad-CAM visualization for explainable AI.',
tech: ['Python', 'TensorFlow', 'MobileNetV2', 'Grad-CAM'],
highlights: ['Explainable AI', 'Deepfake Detection', 'Heatmap Visualization'],
color: 'from-yellow-400 to-yellow-500',
bgColor: 'bg-white',
textColor: 'text-gray-900'
},
{
title: 'TejStarter',
subtitle: 'Startup Platform',
description: 'Built an interactive platform for showcasing startups with live synchronization using React and Firebase Realtime Database.',
tech: ['React', 'Firebase', 'JavaScript', 'CSS'],
highlights: ['Real-time Sync', 'Startup Showcase', 'Responsive Design'],
color: 'from-yellow-400 to-yellow-500',
bgColor: 'bg-white',
textColor: 'text-gray-900'
}
];




const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Featured </span>
            <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">Building innovative solutions to real-world problems</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative ${project.bgColor} rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/30 animate-slide-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Gradient Bar */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>

              {/* Card Content */}
              <div className="p-8 relative z-10">
                <h3 className={`text-2xl font-bold mb-2 ${project.textColor}`}>{project.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{project.subtitle}</p>
                <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <div className="border-t border-gray-200 pt-4">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center gap-2 mb-2">
                      <span className="text-yellow-400">▹</span>
                      <span className="text-gray-600 text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>

        <div className="text-center space-x-4">
          <a
            href="https://github.com/sakibgitacc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/50 hover:scale-105"
          >
            View All Projects
            <ArrowRight size={20} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800/50 border border-gray-700 text-gray-100 font-semibold rounded-lg transition-all duration-300 hover:bg-gray-700/50 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

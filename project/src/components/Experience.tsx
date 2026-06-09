import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'TejStarter',
    location: 'Sangli, India',
    role: 'Web Development Intern',
    period: 'May 2025 – July 2025',
    description: [
      'Developed and optimized responsive client websites using React.js and Firebase',
      'Assisted in building and integrating REST APIs using Node.js and Express',
      'Implemented WebSocket-based components for live data updates',
      'Handled end-to-end deployment including frontend and backend hosting'
    ]
  },
  {
    company: 'Cisco Virtual Internship',
    location: 'Remote',
    role: 'Cybersecurity',
    period: 'June 2025 – August 2025',
    description: [
      'Acquired hands-on exposure to network security and ethical hacking',
      'Learned password exploitation across Windows and Linux systems',
      'Completed certifications in Junior Cybersecurity Analyst'
    ]
  },
  {
    company: 'Bits Techno',
    location: 'Kolhapur, India',
    role: 'Ethical Hacking Intern',
    period: 'May 2022 – July 2022',
    description: [
      'Gained practical experience in network security fundamentals',
      'Explored penetration testing techniques',
      'Studied social engineering attack methodologies'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-transparent via-gray-900/30 to-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Professional </span>
            <span className="text-cyan-400">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">Building expertise through diverse roles</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-8 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 animate-slide-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute left-0 top-0 w-1 h-0 bg-gradient-to-b from-cyan-400 to-blue-500 group-hover:h-full transition-all duration-500 rounded-l-xl"></div>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                    <Briefcase size={18} />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                  <Calendar size={18} />
                  <span className="text-sm">{exp.period}</span>
                </div>
              </div>

              <p className="text-gray-500 text-sm mb-4">{exp.location}</p>

              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span className="group-hover:text-gray-300 transition-colors duration-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
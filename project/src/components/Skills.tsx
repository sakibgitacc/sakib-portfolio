import { Code, Server, Smartphone, Wrench, BookOpen } from 'lucide-react';

const skillCategories = [
  {
    icon: Code,
    title: 'Languages',
    skills: ['Java', 'AI/ML', 'JavaScript', 'TypeScript'],
    color: 'cyan'
  },
  {
    icon: Server,
    title: 'Full-Stack',
    skills: ['React.js', 'Node.js', 'MongoDB', 'MySQL', 'Firebase', 'AWS', 'Tailwind CSS'],
    color: 'blue'
  },
  {
    icon: Smartphone,
    title: 'Android',
    skills: ['Java', 'Android SDK', 'Offline Processing', 'Material Design'],
    color: 'green'
  },
  {
    icon: Wrench,
    title: 'Tools',
    skills: ['Git', 'Linux', 'Firebase Realtime DB', 'WebSocket', 'REST APIs'],
    color: 'purple'
  },
  {
    icon: BookOpen,
    title: 'Foundations',
    skills: ['OOP', 'DSA', 'OS', 'DBMS', 'Algorithms', 'CN', 'System Design'],
    color: 'yellow'
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-transparent via-gray-900/30 to-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Technical </span>
            <span className="text-cyan-400">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg">Comprehensive expertise across the development stack</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-6 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105 animate-slide-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors duration-300">
                    <Icon className="text-cyan-400" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-800/50 text-gray-300 text-sm rounded-full border border-gray-700/50 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
import { Award, Trophy, Medal } from 'lucide-react';

const achievements = [
  {
    title: 'Winner - Project Competition',
    organization: 'Kolhapur Institute of Technology & GPK Kolhapur',
    description: 'Recognized for innovative Android project "Assistify"',
    icon: Trophy
  },
  {
    title: 'Runner-up - YBIT College Competition',
    organization: 'MSBTE No.1 Polytechnic Award',
    description: 'Awarded for "Assistify" offline mobile assistant project',
    icon: Medal
  },
  {
    title: 'Winner - Project Competition',
    organization: 'Government Polytechnic Kolhapur',
    description: 'Excellence in mobile application development',
    icon: Trophy
  }
];

const certifications = [
  'Java & Android - VJTech',
  'Cisco Virtual Internship',
  'Cybersecurity Intro - Cisco',
  'Junior Cybersecurity Analyst - Cisco',
  'Ethical AI - IBM',
  'RAG Intro - IBM',
  'Leadership - SkillMatrix',
  'React Boot Camp - Lets Upgrade',
  'ML Intro - Infosys',
  'Data Science Bootcamp - Ekeeda'
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Achievements & </span>
            <span className="text-cyan-400">Recognition</span>
          </h2>
          <p className="text-gray-400 text-lg">Awards and certifications earned along the journey</p>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-cyan-400 mb-8 flex items-center gap-3">
            <Award size={28} />
            Competition Awards
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-6 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105 animate-slide-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors duration-300">
                    <Icon className="text-yellow-400" size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {achievement.title}
                  </h4>
                  <p className="text-cyan-400 text-sm mb-2">{achievement.organization}</p>
                  <p className="text-gray-400 text-sm">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-cyan-400 mb-8 flex items-center gap-3">
            <Award size={28} />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-4 rounded-lg border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover:animate-pulse"></div>
                  <span className="text-gray-300 group-hover:text-cyan-400 transition-colors duration-300">
                    {cert}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
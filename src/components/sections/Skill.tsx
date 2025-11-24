"use client";

import { useState } from "react";
import { Code2, Database, Palette, Wrench, Server, Smartphone } from "lucide-react";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const categories = [
    { name: "Frontend", icon: Code2 },
    { name: "Backend", icon: Server },
    { name: "Mobile", icon: Smartphone },
    { name: "Database", icon: Database },
    { name: "Design", icon: Palette },
    { name: "Tools", icon: Wrench },
  ];

  const skills = {
    Frontend: [
      { name: "React", level: 95, color: "from-cyan-500 to-blue-500" },
      { name: "Next.js", level: 90, color: "from-blue-500 to-violet-500" },
      { name: "TypeScript", level: 88, color: "from-cyan-400 to-blue-400" },
      { name: "Tailwind CSS", level: 92, color: "from-blue-400 to-cyan-400" },
      { name: "JavaScript", level: 93, color: "from-cyan-500 to-blue-600" },
      { name: "HTML/CSS", level: 95, color: "from-blue-500 to-cyan-500" },
    ],
    Backend: [
      { name: "Node.js", level: 90, color: "from-cyan-500 to-blue-500" },
      { name: "Express.js", level: 88, color: "from-blue-500 to-violet-500" },
      { name: "Python", level: 85, color: "from-cyan-400 to-blue-400" },
      { name: "Django", level: 82, color: "from-blue-400 to-cyan-400" },
      { name: "RESTful APIs", level: 93, color: "from-cyan-500 to-blue-600" },
      { name: "GraphQL", level: 80, color: "from-blue-500 to-cyan-500" },
    ],
    Mobile: [
      { name: "React Native", level: 87, color: "from-cyan-500 to-blue-500" },
      { name: "Flutter", level: 83, color: "from-blue-500 to-violet-500" },
      { name: "iOS Development", level: 78, color: "from-cyan-400 to-blue-400" },
      { name: "Android Development", level: 80, color: "from-blue-400 to-cyan-400" },
      { name: "Expo", level: 85, color: "from-cyan-500 to-blue-600" },
      { name: "Mobile UI/UX", level: 88, color: "from-blue-500 to-cyan-500" },
    ],
    Database: [
      { name: "MongoDB", level: 90, color: "from-cyan-500 to-blue-500" },
      { name: "PostgreSQL", level: 88, color: "from-blue-500 to-violet-500" },
      { name: "MySQL", level: 85, color: "from-cyan-400 to-blue-400" },
      { name: "Redis", level: 82, color: "from-blue-400 to-cyan-400" },
      { name: "Firebase", level: 87, color: "from-cyan-500 to-blue-600" },
      { name: "Prisma", level: 83, color: "from-blue-500 to-cyan-500" },
    ],
    Design: [
      { name: "Figma", level: 85, color: "from-cyan-500 to-blue-500" },
      { name: "Adobe XD", level: 80, color: "from-blue-500 to-violet-500" },
      { name: "UI/UX Design", level: 88, color: "from-cyan-400 to-blue-400" },
      { name: "Responsive Design", level: 93, color: "from-blue-400 to-cyan-400" },
      { name: "Prototyping", level: 82, color: "from-cyan-500 to-blue-600" },
      { name: "Design Systems", level: 85, color: "from-blue-500 to-cyan-500" },
    ],
    Tools: [
      { name: "Git/GitHub", level: 92, color: "from-cyan-500 to-blue-500" },
      { name: "Docker", level: 85, color: "from-blue-500 to-violet-500" },
      { name: "VS Code", level: 95, color: "from-cyan-400 to-blue-400" },
      { name: "Postman", level: 90, color: "from-blue-400 to-cyan-400" },
      { name: "Jira", level: 83, color: "from-cyan-500 to-blue-600" },
      { name: "AWS", level: 78, color: "from-blue-500 to-cyan-500" },
    ],
  };

  const currentSkills = skills[activeCategory as keyof typeof skills];

  return (
    <section id="skills" className="relative min-h-screen bg-slate-950 py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-96 h-96 top-20 -left-40 bg-blue-600 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute w-96 h-96 bottom-40 -right-40 bg-violet-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
      </div>

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-5 -z-10"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(6, 182, 212, 0.15) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(6, 182, 212, 0.15) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-40">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-light font-serif text-slate-200 mb-4">
            My <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.name
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                    : "bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400"
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {currentSkills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 group"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-slate-200 font-semibold text-lg">{skill.name}</h3>
                <span className="text-cyan-400 font-bold text-sm">{skill.level}%</span>
              </div>

              {/* Progress Bar */}
              <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg`}
                  style={{ width: `${skill.level}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 max-w-3xl">
            <h3 className="text-2xl font-light font-serif text-slate-200 mb-4">
              Continuous <span className="text-cyan-400">Learning</span>
            </h3>
            <p className="text-slate-400 leading-relaxed">
              I'm constantly expanding my skill set and staying up-to-date with the latest technologies. 
              Currently exploring advanced AI/ML frameworks, cloud architecture, and emerging web technologies 
              to deliver cutting-edge solutions.
            </p>
          </div>
        </div>

        {/* Certifications/Achievements (Optional) */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center hover:border-cyan-500/50 transition-all">
            <div className="text-4xl mb-3">🏆</div>
            <h4 className="text-cyan-400 text-2xl font-bold mb-2">4</h4>
            <p className="text-slate-400 text-sm">Publications</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center hover:border-cyan-500/50 transition-all">
            <div className="text-4xl mb-3">📜</div>
            <h4 className="text-cyan-400 text-2xl font-bold mb-2">8+</h4>
            <p className="text-slate-400 text-sm">Certifications</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center hover:border-cyan-500/50 transition-all">
            <div className="text-4xl mb-3">💡</div>
            <h4 className="text-cyan-400 text-2xl font-bold mb-2">25+</h4>
            <p className="text-slate-400 text-sm">Projects Completed</p>
          </div>
        </div>
      </div>
    </section>
  );
}
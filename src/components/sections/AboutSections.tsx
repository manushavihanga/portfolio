import { Code2, Smartphone, Brain, Server, Download, Award, Briefcase, GraduationCap } from "lucide-react";

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description: "Building scalable web applications with React, Next.js, and modern backend technologies.",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Creating seamless mobile experiences with React Native and Flutter.",
    },
    {
      icon: Brain,
      title: "AI Engineering",
      description: "Implementing intelligent solutions using machine learning and AI frameworks.",
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Designing robust APIs and microservices with Node.js, Python, and databases.",
    },
  ];

  const stats = [
    { icon: Briefcase, value: "2+", label: "Years Experience" },
    { icon: Code2, value: "25+", label: "Projects Completed" },
    { icon: Award, value: "4", label: "Publications" },
    { icon: GraduationCap, value: "10+", label: "Technologies" },
  ];

  return (
    <section id="about" className="relative min-h-screen bg-slate-950 py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-96 h-96 top-20 -left-40 bg-cyan-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute w-96 h-96 bottom-40 -right-40 bg-blue-600 rounded-full blur-3xl opacity-10 animate-pulse"></div>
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

      <div className="max-w-8xl mx-auto px-6 lg:px-40 mt-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-light font-serif text-slate-200 mb-4">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid  gap-16 mb-20">
          

          {/* Right: Bio and Details */}
          <div className="space-y-6">
            <div className="space-y-4">
              
              <p className="text-slate-400 leading-relaxed text-lg">
                I am Manusha Vihanga, a dedicated Software Engineer with a strong academic foundation in Computer Science and a specialization in Artificial Intelligence. I focus on delivering clean, scalable, and reliable software solutions using modern full-stack technologies.

              </p>
              <p className="text-slate-400 leading-relaxed text-lg">
                My expertise spans end-to-end application development — from crafting intuitive, responsive front-end interfaces to engineering secure and efficient backend systems. I have hands-on experience building microservices, REST APIs, data-driven applications, and intelligent systems that integrate AI capabilities where necessary.
              </p>
              <p className="text-slate-400 leading-relaxed text-lg">
                I am passionate about writing maintainable code, understanding system architecture, and continuously expanding my knowledge across modern frameworks and tools. With strong communication skills and a growth-oriented mindset, I aim to build software that is not only functional but impactful.

I am motivated to contribute to innovative engineering teams and take on challenges that allow me to grow as a well-rounded Software Engineer.
              </p>
            </div>

            {/* CTA Button */}
            
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-20">
          <h3 className="text-3xl font-light font-serif text-slate-200 mb-10 text-center">
            What I <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Do</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 hover:bg-slate-900/70 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7 text-cyan-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-200 mb-2">{skill.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{skill.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { Award, Briefcase, Code2, GraduationCap } from "lucide-react";
import TypingTitle from "../animation/TypingTitle";

export default function Hero() {
  const titles: string[] = [
    "Software Engineer",
    "AI/ML Engineer",
    "Full Stack Developer",
    "Mobile App Developer",
    "Researcher",
  ];

  const stats = [
    { icon: Briefcase, value: "2+", label: "Years Experience" },
    { icon: Code2, value: "25+", label: "Projects Completed" },
   
  ];


  return (
    <section className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-96 h-96 -top-40 -left-40 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 -top-40 -right-40 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bottom-20 left-1/2 -translate-x-1/2 bg-violet-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      </div>

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-10 -z-10"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(6, 182, 212, 0.15) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(6, 182, 212, 0.15) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>

      <div className="relative w-full px-6 lg:px-40 flex items-center justify-between gap-16">
        {/* LEFT CONTENT */}
        <div className="flex-1 space-y-8">
          <h1 className="text-6xl lg:text-4xl font-light font-serif leading-tight mb-4">
            <span className="block text-slate-400 text-2xl mb-2">Hi, I'm</span>
            <span className="block text-slate-400">Vihanga Senavirathna</span>
          </h1>

          <p className="text-[72px] font-light font-serif text-slate-300 flex items-center gap-2 h-[80px]">
            <TypingTitle titles={titles} speed={120} pause={1000} />
          </p>

          <p className="text-slate-400 max-w-lg text-lg">
            Transforming ideas into intelligent applications through AI and
            innovation.
          </p>

          <div className="flex gap-4">
            <a
              href="#contact"
              className="group px-8 py-3 border border-cyan-500/30 text-cyan-300 rounded-lg hover:bg-cyan-500/10 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Download CV</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </a>
            <a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow hover:shadow-cyan-500/40 transition-all"
            >
              Hire Me
            </a>
          </div>
          <div className="w-full flex mt-10 -mr-100">
            <div className="space-y-8">
            

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 group"
                  >
                    <IconComponent className="w-8 h-8 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="text-3xl font-bold text-slate-200 mb-1">{stat.value}</h3>
                    <p className="text-slate-400 text-sm">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-[410px] h-[410px] flex-shrink-0 relative mr-0 lg:mr-0">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-0 w-[370px] h-[370px] rounded-full bg-black/30 blur-2xl opacity-50"></div>

          <div className="relative group w-full h-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-full opacity-50 group-hover:opacity-100 blur transition duration-500"></div>

            <img
              src="/portfolio.png"
              alt="Manusha"
              className="relative w-full h-full object-cover rounded-full grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100 group-hover:contrast-100 transition-all duration-500 shadow-2xl"
            />

            <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-500/30 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-3 bg-cyan-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}

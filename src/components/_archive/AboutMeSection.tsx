"use client";

import { motion } from "framer-motion";

export default function AboutMeSection() {
  const profileSkills = [
    { name: "Architect and designer", level: 90 },
    { name: "Interior and designer", level: 85 },
    { name: "Constructer", level: 80 }
  ];

  const softwareSkills = [
    { name: "3ds max", level: 85 },
    { name: "AutoCAD", level: 80 },
    { name: "Revit", level: 95 }
  ];

  const experiences = [
    {
      role: "Senior Architectural Designer",
      company: "ACHIQUAD AND MODULUR Studio",
      period: "2022 - 2023",
      points: [
        "I thoroughly studied and practiced Modulur studio revit working drawings.",
        "ARCHIQUAD company worked as an engineer."
      ]
    },
    {
      role: "Junior Architectural Designer",
      company: "\"MARKAZ\" Studio",
      period: "2021 - 2022",
      points: [
        "Architectural working projects were developed and the building worked with facade cornices.",
        "Edited editorial photos for clients and magazines, and social media posts worked with interior design projects."
      ]
    }
  ];

  return (
    <section className="relative w-full py-32 px-6 flex flex-col items-center bg-[#050505] border-t border-white/5 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl w-full flex flex-col items-center z-10"
      >
        <h2 className="text-3xl md:text-5xl font-black text-white/50 mb-16 uppercase tracking-[0.2em] text-center transform -skew-x-12">
          About <span className="text-red-500 shadow-[0_0_20px_#ff1a1a]">Me</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-16 w-full items-start">
          {/* Left Column: Image, Contact, Education */}
          <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start space-y-10">
            {/* Image */}
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-2 border-red-500/50 p-2 shadow-[0_0_30px_rgba(255,26,26,0.2)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-black relative flex items-center justify-center">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img src="/images/bekmurod-ergashev.jpg" alt="Bekmurod Ergashev" className="w-full h-full object-cover object-[center_30%] scale-[1.3] grayscale hover:grayscale-0 transition-all duration-500" />
                 <div className="absolute inset-0 bg-red-500/10 mix-blend-overlay pointer-events-none"></div>
              </div>
            </div>
            
            <div className="text-center lg:text-left w-full">
              <h3 className="text-3xl font-mono text-white tracking-widest mb-2 font-bold break-words">ERGASHEV BEKMUROD</h3>
              <p className="text-red-400 font-mono text-xs uppercase tracking-[0.3em] mb-6 drop-shadow-[0_0_8px_rgba(255,26,26,0.8)]">Architect and Designer</p>
            </div>

            {/* Contact */}
            <div className="w-full glass-panel-dark p-6 rounded-xl border border-white/5 space-y-4 shadow-lg">
              <h4 className="text-white/50 font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-2 mb-4">Contact</h4>
              <div className="space-y-3 text-sm font-mono tracking-wider text-gray-300">
                <p><span className="text-red-400">P:</span> +99899 972 59 30</p>
                <p><span className="text-red-400">E:</span> bekmurodergas@gmail.com</p>
                <p><span className="text-red-400">A:</span> Almazar street Usta Alim, Tashkent City</p>
              </div>
            </div>

            {/* Education */}
            <div className="w-full glass-panel-dark p-6 rounded-xl border border-white/5 space-y-4 shadow-lg">
              <h4 className="text-white/50 font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-2 mb-4">Education</h4>
              <div className="space-y-4 text-sm font-mono text-gray-300">
                <div>
                  <h5 className="text-white font-bold tracking-wider">Master of Design</h5>
                  <p className="text-xs text-red-400 mt-1 uppercase tracking-widest">ART DECO STUDY</p>
                  <p className="text-xs text-gray-500 mt-1">technical supervisor</p>
                </div>
                <div>
                  <h5 className="text-white font-bold tracking-wider">Bachelor of Design</h5>
                  <p className="text-xs text-red-400 mt-1 uppercase tracking-widest">University of Architecture</p>
                  <p className="text-xs text-gray-500 mt-1">2019 - 2023</p>
                </div>
              </div>
            </div>
            
            {/* Reference */}
            <div className="w-full glass-panel-dark p-6 rounded-xl border border-white/5 space-y-4 shadow-lg">
              <h4 className="text-white/50 font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-2 mb-4">Reference</h4>
              <div className="space-y-1 text-sm font-mono text-gray-300 tracking-wider">
                <p className="text-white font-bold lg:whitespace-nowrap">Arch one unity Studio</p>
                <p className="text-xs text-red-400 mt-1 break-all">archoneunity@gmail.com</p>
                <p className="text-xs text-gray-500 mt-1">+999.972.59.30</p>
              </div>
            </div>
          </div>

          {/* Right Column: Profile, Experience, Skills, Video */}
          <div className="w-full lg:w-2/3 flex flex-col space-y-10">
            
            {/* Profile Info */}
            <div className="glass-panel-dark p-6 rounded-xl border border-white/5 shadow-lg">
              <h4 className="text-white/50 font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-2 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_#ff1a1a]" />
                My Profile
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Assists the creation of architectural working drawings and work with them in commissioning. I can work with interior working drawings and designs. I can make construction solutions for medium-rise buildings. My communication skills are excellent, and I have a strong commitment to research.
              </p>
            </div>

            {/* Experience */}
            <div className="glass-panel-dark p-6 rounded-xl border border-white/5 shadow-lg">
              <h4 className="text-white/50 font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-2 mb-6 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_#ff1a1a]" />
                Experience
              </h4>
              <div className="space-y-8">
                {experiences.map((exp, i) => (
                  <div key={i} className="relative pl-4 border-l border-red-500/30">
                    <div className="absolute -left-[5px] top-0 w-2 h-2 bg-red-500 rotate-45" />
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h5 className="text-white font-mono font-bold tracking-wider">{exp.role}</h5>
                      <span className="text-red-400 text-xs font-mono md:ml-4 whitespace-nowrap">{exp.period}</span>
                    </div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-mono mb-3">{exp.company}</p>
                    <ul className="list-disc list-inside text-sm text-gray-400 space-y-2">
                      {exp.points.map((pt, j) => (
                        <li key={j} className="text-white/70 leading-relaxed">{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="glass-panel-dark p-6 rounded-xl border border-white/5 shadow-lg">
              <h4 className="text-white/50 font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-2 mb-6 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_#ff1a1a]" />
                Skills & Software
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h5 className="text-white/70 text-xs font-mono tracking-widest mb-4">PROFESSIONAL</h5>
                  {profileSkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-xs font-mono text-gray-300 mb-1">
                        <span>{skill.name}</span>
                        <span className="text-red-400">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-red-500 shadow-[0_0_10px_#ff1a1a] rounded-full" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h5 className="text-white/70 text-xs font-mono tracking-widest mb-4">SOFTWARE</h5>
                  {softwareSkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-xs font-mono text-gray-300 mb-1">
                        <span>{skill.name}</span>
                        <span className="text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-cyan-500 shadow-[0_0_10px_#00f0ff] rounded-full" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Video & Diploma */}
            <div className="glass-panel-dark p-6 rounded-xl border border-white/5 flex flex-col space-y-6 shadow-lg">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_#ff1a1a]" />
                <h3 className="text-sm font-mono text-white/70 uppercase tracking-widest">Najot Ta&apos;lim Diplom Loyihasi</h3>
              </div>
              <div className="w-full aspect-video bg-black rounded-lg overflow-hidden relative group border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <video 
                  src="/videos/diplom.mp4" 
                  controls 
                  controlsList="nodownload"
                  className="w-full h-full object-cover"
                  poster="/images/bg_anti_gravity.png"
                />
                {/* Sci-fi corners */}
                <div className="absolute top-0 left-0 w-8 h-[1px] bg-red-500/50 pointer-events-none" />
                <div className="absolute top-0 left-0 w-[1px] h-8 bg-red-500/50 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-red-500/50 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-red-500/50 pointer-events-none" />
              </div>
              <p className="text-gray-500 text-xs font-mono tracking-wider italic">
                * The architecture of my final graduation project showcase.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

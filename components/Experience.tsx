import React from 'react';
import Section from './ui/Section';
import { EXPERIENCE } from '../constants';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Work Experience" subtitle="Professional Journey" className="bg-slate-900/30">
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent transform -translate-x-1/2 md:translate-x-0 ml-6 md:ml-0" />

        {EXPERIENCE.map((exp, index) => (
          <div key={index} className="relative mb-16 last:mb-0">
            <div className={`flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Timeline Dot */}
              <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950 z-10 shadow-[0_0_15px_rgba(6,182,212,0.6)]" />

              {/* Date (Desktop) */}
              <div className={`hidden md:block w-1/2 px-12 py-2 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                <span className="text-cyan-400 font-mono text-sm tracking-widest">{exp.period}</span>
              </div>

              {/* Content Card */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className="ml-12 md:ml-0 w-full md:w-1/2 px-4 md:px-12"
              >
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-6 rounded-2xl hover:border-purple-500/50 transition-all shadow-xl">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Briefcase size={18} className="text-purple-400" />
                        {exp.role}
                      </h3>
                      <h4 className="text-lg text-cyan-400 mt-1">{exp.company}</h4>
                    </div>
                    {/* Date (Mobile) */}
                    <div className="md:hidden flex items-center gap-1 text-xs text-slate-400 mt-1 bg-slate-900 px-2 py-1 rounded">
                      <Calendar size={12} />
                      {exp.period}
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start text-slate-300 text-sm leading-relaxed">
                        <span className="mr-3 mt-1.5 h-1.5 w-1.5 min-w-[6px] rounded-full bg-purple-500/80" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
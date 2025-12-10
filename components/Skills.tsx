import React, { useState } from 'react';
import Section from './ui/Section';
import { SKILLS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const categories = Array.from(new Set(SKILLS.map(s => s.category)));

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredSkills = activeCategory === "All" 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <Section id="skills" title="Skills & Expertise" subtitle="Technical Proficiency" className="bg-slate-950">
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeCategory === "All" 
              ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25" 
              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
          }`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat 
                ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25" 
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-cyan-500/30 transition-colors"
            >
              <div className="flex justify-between items-center mb-4 relative z-10">
                <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{skill.name}</h4>
                <span className="text-xs px-2 py-1 bg-slate-800 rounded text-slate-400">{skill.category}</span>
              </div>
              
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative z-10">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                />
              </div>

              {/* Decorative background glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

export default Skills;
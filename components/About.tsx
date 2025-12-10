import React from 'react';
import Section from './ui/Section';
import { PERSONAL_INFO } from '../constants';
import { motion } from 'framer-motion';
import { Brain, Code, Rocket, Server } from 'lucide-react';

const About: React.FC = () => {
  const cards = [
    { title: "Agentic AI", icon: Brain, desc: "Specialist in autonomous agents & LLMs" },
    { title: "Full Stack", icon: Code, desc: "React, Node, Django, Python expert" },
    { title: "Cloud Ops", icon: Server, desc: "GCP Certified & DevOps practices" },
    { title: "Automation", icon: Rocket, desc: "Workflow automation for Enterprise" },
  ];

  return (
    <Section id="about" title="About Me" subtitle="My Journey" className="bg-slate-900/50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Driving Innovation through <span className="text-cyan-400">AI Automation</span>
          </h3>
          <p className="text-slate-300 leading-relaxed text-lg mb-6">
            {PERSONAL_INFO.summary}
          </p>
          <p className="text-slate-400 leading-relaxed mb-6">
            I specialize in building intelligent systems that not only analyze data but take action. From optimizing financial operations to automating customer support, I leverage the power of Generative AI and robust backend architectures to solve complex enterprise challenges.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
             <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-cyan-500">
                <span className="block text-3xl font-bold text-white mb-1">1.5+</span>
                <span className="text-sm text-slate-400">Years Experience</span>
             </div>
             <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-purple-500">
                <span className="block text-3xl font-bold text-white mb-1">4+</span>
                <span className="text-sm text-slate-400">Major Agents Deployed</span>
             </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="p-6 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all group"
            >
              <card.icon className="w-10 h-10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-lg font-bold text-white mb-2">{card.title}</h4>
              <p className="text-slate-400 text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
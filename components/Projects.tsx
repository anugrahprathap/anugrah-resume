import React from 'react';
import Section from './ui/Section';
import { PROJECTS } from '../constants';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Projects" subtitle="Selected Works" className="bg-slate-950">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 flex flex-col"
          >
            {/* Top Bar Decoration */}
            <div className="h-1 w-full bg-gradient-to-r from-cyan-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

            <div className="p-8 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-slate-800 rounded-lg text-cyan-400 group-hover:text-white group-hover:bg-cyan-500 transition-colors">
                  <Folder size={24} />
                </div>
                <div className="flex gap-4">
                  {/* Assuming we might have links in future, structure is ready */}
                  {project.link && (
                    <a href={project.link} className="text-slate-400 hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 mb-6 leading-relaxed flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Type badge */}
            <div className="absolute top-8 right-8 text-xs font-bold tracking-wider text-slate-500 uppercase">
              {project.type}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
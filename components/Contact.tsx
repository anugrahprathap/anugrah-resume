import React from 'react';
import Section from './ui/Section';
import { SOCIAL_LINKS, PERSONAL_INFO } from '../constants';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="relative bg-slate-900 overflow-hidden">
      {/* Footer background effects */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-black to-transparent pointer-events-none" />
      
      <Section id="contact" title="Get In Touch" subtitle="Let's Connect" className="relative z-10 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-white">Let's build something <span className="text-cyan-400">amazing</span> together.</h3>
            <p className="text-slate-400 text-lg">
              I'm currently looking for new opportunities in AI/ML Engineering. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-medium">{PERSONAL_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="font-medium">{PERSONAL_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="p-3 bg-pink-500/10 rounded-lg text-pink-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-medium">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
               {SOCIAL_LINKS.map((link) => {
                 const Icon = link.platform === 'LinkedIn' ? Linkedin : link.platform === 'GitHub' ? Github : Mail;
                 return (
                   <a 
                     key={link.platform}
                     href={link.url}
                     target="_blank"
                     rel="noreferrer"
                     className="p-4 bg-slate-800 rounded-full text-slate-400 hover:bg-cyan-500 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg"
                   >
                     <Icon size={24} />
                   </a>
                 )
               })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/30 p-8 rounded-3xl border border-slate-700 backdrop-blur-sm"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Name</label>
                  <input type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Email</label>
                  <input type="email" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Subject</label>
                <input type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" placeholder="Project Inquiry" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Message</label>
                <textarea rows={4} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all resize-none" placeholder="Tell me about your project..." />
              </div>

              <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex justify-center items-center gap-2">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
        
        <div className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
        </div>
      </Section>
    </div>
  );
};

export default Contact;
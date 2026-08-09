import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Code2, Send, CheckCircle2 } from 'lucide-react';
import { CandidateInfo } from '../types';

interface ContactProps {
  info: CandidateInfo;
}

export const ContactSection: React.FC<ContactProps> = ({ info }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] text-[#CCFF00]">
            CONNECT DIRECTLY
          </h2>
          <p className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-white">
            Get In Touch
          </p>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Available for Java Full Stack Developer, Backend Microservices, and React engineering roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Badges */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 bg-[#121212] border border-white/10 space-y-4">
              <h3 className="font-extrabold text-white text-base uppercase tracking-tight">
                Direct Contact Information
              </h3>

              <div className="space-y-3 text-xs font-mono">
                <a
                  href={`mailto:${info.email}`}
                  className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 hover:border-[#CCFF00] transition-colors group"
                >
                  <div className="w-9 h-9 bg-black border border-white/10 text-[#CCFF00] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 uppercase block">EMAIL ADDRESS</span>
                    <span className="font-bold text-white group-hover:text-[#CCFF00] transition-colors">{info.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${info.phone}`}
                  className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 hover:border-[#CCFF00] transition-colors group"
                >
                  <div className="w-9 h-9 bg-black border border-white/10 text-[#CCFF00] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 uppercase block">PHONE NUMBER</span>
                    <span className="font-bold text-white group-hover:text-[#CCFF00] transition-colors">{info.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10">
                  <div className="w-9 h-9 bg-black border border-white/10 text-[#CCFF00] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 uppercase block">LOCATION</span>
                    <span className="font-bold text-white uppercase">{info.location}</span>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-2 border-t border-white/10 flex items-center gap-2">
                <a
                  href={info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 border border-white/20 text-white hover:text-[#CCFF00] hover:border-[#CCFF00] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 border border-white/20 text-white hover:text-[#CCFF00] hover:border-[#CCFF00] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={info.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 border border-white/20 text-white hover:text-[#CCFF00] hover:border-[#CCFF00] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Code2 className="w-4 h-4" />
                  <span>LeetCode</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7">
            <div className="p-8 bg-[#121212] border border-white/10 space-y-6">
              
              <h3 className="font-extrabold text-white text-base uppercase tracking-tight">
                Send a Direct Message
              </h3>

              {submitted ? (
                <div className="p-6 bg-white/5 border border-[#CCFF00] text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#CCFF00] mx-auto" />
                  <h4 className="font-bold text-[#CCFF00] uppercase tracking-wider">Message Delivered!</h4>
                  <p className="text-xs text-white/80">Thank you for reaching out. Mohammad will get back to you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-2 text-xs text-[#CCFF00] font-black uppercase underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-white/70 uppercase tracking-wider block mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3 text-xs font-mono border border-white/20 bg-black text-white placeholder-white/40 focus:outline-none focus:border-[#CCFF00]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-white/70 uppercase tracking-wider block mb-1">Your Email</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3 text-xs font-mono border border-white/20 bg-black text-white placeholder-white/40 focus:outline-none focus:border-[#CCFF00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-white/70 uppercase tracking-wider block mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="Job Opportunity / Technical Discussion"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full p-3 text-xs font-mono border border-white/20 bg-black text-white placeholder-white/40 focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-white/70 uppercase tracking-wider block mb-1">Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Hello Mohammad, we loved your Swiggy Clone and Java Spring Boot experience..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3 text-xs font-mono border border-white/20 bg-black text-white placeholder-white/40 focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#CCFF00] hover:bg-white text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

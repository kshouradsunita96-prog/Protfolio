/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  BarChart3, 
  Target, 
  Leaf, 
  TrendingUp, 
  Users, 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Award,
  CheckCircle2,
  Layout,
  PieChart,
  Search,
  ArrowRight,
  ChevronRight,
  Download,
  FileText,
  Github
} from 'lucide-react';
import { 
  HERO_CONTENT, 
  ABOUT_CONTENT, 
  PROJECTS, 
  EXPERIENCE, 
  SKILLS, 
  CERTIFICATIONS, 
  ACHIEVEMENTS, 
  CONTACT,
  SEO_BIO
} from './constants.tsx';

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl mb-4">{title}</h2>
    {subtitle && <p className="text-lg text-zinc-600 max-w-2xl">{subtitle}</p>}
    <div className="h-1 w-20 bg-zinc-900 mt-4"></div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="font-bold text-lg tracking-tight">Sunita Kshourad</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
              <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
              <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
              <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
              <a href="#contact" className="px-4 py-2 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all">Hire Me</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Available for 2026 Marketing Roles
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 mb-6 leading-[1.1]">
                {HERO_CONTENT.headline}
              </h1>
              <p className="text-xl text-zinc-600 mb-10 leading-relaxed">
                {HERO_CONTENT.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="#projects" 
                  className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-zinc-900 text-white font-bold text-lg hover:bg-zinc-800 transition-all group"
                >
                  {HERO_CONTENT.cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-zinc-200 text-zinc-900 font-bold text-lg hover:bg-zinc-100 transition-all"
                >
                  <Download className="mr-2 w-5 h-5" />
                  {HERO_CONTENT.secondaryCta}
                </a>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-5 lg:flex lg:items-center"
            >
              <div className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden bg-white border border-zinc-200 aspect-square flex items-center justify-center p-8">
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex flex-col items-center justify-center text-center">
                    <BarChart3 className="w-10 h-10 text-zinc-900 mb-3" />
                    <span className="text-sm font-bold">Data Analysis</span>
                  </div>
                  <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex flex-col items-center justify-center text-center">
                    <Users className="w-10 h-10 text-zinc-900 mb-3" />
                    <span className="text-sm font-bold">Consumer Insights</span>
                  </div>
                  <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex flex-col items-center justify-center text-center">
                    <Leaf className="w-10 h-10 text-emerald-600 mb-3" />
                    <span className="text-sm font-bold">Sustainability</span>
                  </div>
                  <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex flex-col items-center justify-center text-center">
                    <Target className="w-10 h-10 text-zinc-900 mb-3" />
                    <span className="text-sm font-bold">Strategy</span>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-zinc-900/5 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeader title="Strategic Positioning" />
              <p className="text-xl text-zinc-600 leading-relaxed mb-8">
                {ABOUT_CONTENT.summary}
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {ABOUT_CONTENT.strengths.map((strength, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    <span className="font-medium text-zinc-900">{strength}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-200">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Layout className="w-5 h-5" />
                Technical Stack
              </h3>
              <div className="space-y-6">
                {ABOUT_CONTENT.techStack.map((tech, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-zinc-900">{tech.name}</span>
                      <span className="text-sm text-zinc-500">{tech.level}</span>
                    </div>
                    <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full bg-zinc-900"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Featured Case Studies" 
            subtitle="Proof of work over claims. Each project represents a specific marketing challenge solved with data and strategy."
          />
          <div className="space-y-20">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={idx % 2 !== 0 ? 'lg:order-2' : ''}>
                  <div className="mb-4 inline-flex items-center gap-2 text-zinc-500 font-bold text-sm uppercase tracking-widest">
                    {project.icon}
                    {project.company}
                  </div>
                  <h3 className="text-4xl font-bold mb-6">{project.title}</h3>
                  
                  <div className="space-y-6 mb-8">
                    <div>
                      <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-2">The Problem</h4>
                      <p className="text-lg text-zinc-700">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-2">The Approach</h4>
                      <p className="text-lg text-zinc-700">{project.approach}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool, i) => (
                        <span key={i} className="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-xs font-bold border border-zinc-200">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl mb-8">
                    <div className="flex items-center gap-2 text-emerald-700 font-bold mb-2">
                      <TrendingUp className="w-5 h-5" />
                      Impact & Results
                    </div>
                    <p className="text-emerald-900 font-medium">{project.results}</p>
                    <div className="mt-4 pt-4 border-t border-emerald-100 flex items-center gap-4">
                      <div className="text-sm font-bold text-emerald-800">
                        <span className="block text-xs text-emerald-600/60 uppercase">Key Metric</span>
                        {project.metrics}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <a href={project.demoLink} className="inline-flex items-center text-zinc-900 font-bold hover:underline">
                      View Case Study <ExternalLink className="ml-1 w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div className={`relative ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-[4/3] bg-zinc-200 rounded-3xl overflow-hidden shadow-xl border border-zinc-300 group">
                    <img 
                      src={`https://picsum.photos/seed/${project.id}/800/600`} 
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-zinc-900/10 group-hover:bg-transparent transition-all"></div>
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-zinc-100 hidden sm:block">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-white">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Status</div>
                        <div className="font-bold">Completed</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Professional Experience</h2>
            <div className="h-1 w-20 bg-white mt-4"></div>
          </div>
          <div className="space-y-12">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="relative pl-8 border-l border-zinc-700">
                <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] bg-white rounded-full"></div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-zinc-400 font-medium text-lg">{exp.company}</p>
                  </div>
                  <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm mt-2 md:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-4">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-300 leading-relaxed">
                      <ChevronRight className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Certs Section */}
      <section id="skills" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <SectionHeader title="Skills & Expertise" />
              <div className="grid sm:grid-cols-2 gap-12">
                {SKILLS.map((skillGroup, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg font-bold mb-6 text-zinc-400 uppercase tracking-widest">{skillGroup.category}</h3>
                    <div className="flex flex-wrap gap-3">
                      {skillGroup.items.map((skill, i) => (
                        <span key={i} className="px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 font-medium hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-8 text-zinc-400 uppercase tracking-widest">Certifications</h3>
              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <Award className="w-5 h-5 text-zinc-900" />
                    <span className="font-bold text-zinc-900">{cert}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 bg-zinc-900 rounded-3xl text-white">
                <h3 className="text-xl font-bold mb-4">Achievements</h3>
                {ACHIEVEMENTS.map((ach, idx) => (
                  <div key={idx}>
                    <div className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-1">{ach.title}</div>
                    <div className="font-bold text-lg mb-2">{ach.event}</div>
                    <p className="text-zinc-400 text-sm">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
                Ready to drive growth?
              </h2>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                {CONTACT.pitch}
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a 
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center justify-center px-10 py-5 bg-white text-zinc-900 rounded-2xl font-bold text-xl hover:bg-zinc-100 transition-all"
                >
                  <Mail className="mr-3 w-6 h-6" />
                  Email Me
                </a>
                <a 
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-10 py-5 bg-zinc-800 text-white rounded-2xl font-bold text-xl hover:bg-zinc-700 transition-all border border-zinc-700"
                >
                  <Linkedin className="mr-3 w-6 h-6" />
                  LinkedIn
                </a>
              </div>
            </div>
            {/* Decorative background patterns */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]"></div>
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Bio (Hidden but present for crawlers) */}
      <section className="sr-only">
        <h2>SEO Professional Bio</h2>
        <p>{SEO_BIO}</p>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-900 rounded flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="font-bold text-zinc-900">Sunita Kshourad</span>
          </div>
          <p className="text-zinc-500 text-sm">
            © 2024 Sunita Basavaraj Kshourad. Built for impact.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>

      {/* Suggestions Section (For the user/recruiter to see the "10x stronger" advice) */}
      <section className="py-12 bg-zinc-100 border-t border-zinc-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-200">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-zinc-900" />
              How to Make This Portfolio 10x Stronger
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-zinc-900 mb-3">Missing Proof Signals</h4>
                <ul className="space-y-2 text-sm text-zinc-600 list-disc pl-4">
                  <li>Add actual screenshots of the "Green Ghar" Canva designs.</li>
                  <li>Include a PDF link to the full Pricing Strategy Study.</li>
                  <li>A testimonial from the Bellad Hero Showroom manager.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 mb-3">Advanced Differentiators</h4>
                <ul className="space-y-2 text-sm text-zinc-600 list-disc pl-4">
                  <li><strong>Metrics Dashboard:</strong> Create a simple interactive chart showing the survey data from your internship.</li>
                  <li><strong>Blog:</strong> Write 2-3 short articles on LinkedIn about "Marketing in Tier-2 Cities" or "Rural Consumer Psychology."</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

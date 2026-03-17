import React, { useState } from "react";
import { motion } from "motion/react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import {
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  Terminal,
  Database,
  Phone,
  Cloud,
  BrainCircuit,
  MessageSquare,
  Sparkles,
  Zap,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

// --- Types ---
interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  features: string[];
  primaryButton: { label: string; href: string };
  secondaryButton: { label: string; href: string };
}

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Skill {
  name: string;
  icon: React.ReactNode;
  category: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold text-white"
        >
          NP<span className="text-primary">.</span>
        </motion.a>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:block px-5 py-2 rounded-full bg-white/10 text-sm font-medium hover:bg-white/20 transition-all"
        >
          Hire Me
        </motion.a>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Layers size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-dark/95 border-b border-white/10 px-6 py-8 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-slate-300"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-6 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10 animate-pulse delay-700" />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6"
          >
            <Sparkles size={14} /> Available for new opportunities
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-6">
            Nwosu <span className="text-gradient">Paul</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-display font-medium text-slate-300 mb-6">
            Software Engineer & AI Engineer
          </h2>

          <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
            Building intelligent software systems, AI-powered applications, and scalable digital platforms designed for innovation and real-world impact.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary flex items-center gap-2">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5]">
            <img
              src="/paul-nwosu.png"
              alt="Nwosu Paul"
              className="w-full h-full object-cover transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 border-t-2 border-r-2 border-primary/50 rounded-tr-3xl" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-2 border-l-2 border-secondary/50 rounded-bl-3xl" />

          <div className="absolute bottom-10 -left-12 z-20 glass p-6 rounded-2xl hidden lg:block animate-bounce shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <BrainCircuit size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Expertise</p>
                <p className="text-sm font-bold text-white">AI & Machine Learning</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-display font-bold mb-8">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              Nwosu Paul is a Software and AI Engineer passionate about building intelligent systems and modern digital solutions.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              His work focuses on developing scalable software, integrating artificial intelligence into applications, and solving complex problems through technology.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              He is driven by the vision of using technology to create impactful solutions for businesses, startups, and organizations.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-3xl font-bold text-white mb-1">5+</h4>
                <p className="text-sm text-slate-400">Years Experience</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-3xl font-bold text-white mb-1">20+</h4>
                <p className="text-sm text-slate-400">Projects Delivered</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-48 rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400&h=400" alt="Code on Screen" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="h-64 rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400&h=600" alt="AI and Technology" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400&h=600" alt="Circuit Board" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="h-48 rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400&h=400" alt="Programming Logic" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills: Skill[] = [
    { name: "Python", icon: <Terminal size={20} />, category: "Languages" },
    { name: "JavaScript", icon: <Code2 size={20} />, category: "Languages" },
    { name: "TypeScript", icon: <Code2 size={20} />, category: "Languages" },
    { name: "React", icon: <Globe size={20} />, category: "Frontend" },
    { name: "Next.js", icon: <Zap size={20} />, category: "Frontend" },
    { name: "HTML", icon: <Code2 size={20} />, category: "Frontend" },
    { name: "CSS", icon: <Code2 size={20} />, category: "Frontend" },
    { name: "Node.js", icon: <Database size={20} />, category: "Backend" },
    { name: "Express", icon: <Layers size={20} />, category: "Backend" },
    { name: "Machine Learning", icon: <BrainCircuit size={20} />, category: "AI" },
    { name: "AI APIs", icon: <Sparkles size={20} />, category: "AI" },
    { name: "Data Processing", icon: <Database size={20} />, category: "AI" },
    { name: "Git", icon: <Code2 size={20} />, category: "Tools" },
    { name: "Docker", icon: <Cloud size={20} />, category: "Tools" },
    { name: "Cloud Deployment", icon: <Cloud size={20} />, category: "Tools" },
  ];

  const categories = [
    { name: "Languages", color: "text-blue-400", bg: "bg-blue-400/10", border: "group-hover:border-blue-400/50", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(96,165,250,0.3)]" },
    { name: "Frontend", color: "text-pink-400", bg: "bg-pink-400/10", border: "group-hover:border-pink-400/50", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(244,114,182,0.3)]" },
    { name: "Backend", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "group-hover:border-emerald-400/50", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(52,211,153,0.3)]" },
    { name: "AI", color: "text-violet-400", bg: "bg-violet-400/10", border: "group-hover:border-violet-400/50", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(167,139,250,0.3)]" },
    { name: "Tools", color: "text-orange-400", bg: "bg-orange-400/10", border: "group-hover:border-orange-400/50", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(251,146,60,0.3)]" },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Technical <span className="text-primary">Skills</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A comprehensive overview of my technical stack and engineering capabilities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-8 rounded-3xl bg-card border border-white/5 transition-all duration-500 group ${cat.border} ${cat.glow}`}
            >
              <h3 className={`text-xl font-display font-bold mb-6 flex items-center gap-3 ${cat.color}`}>
                <div className={`w-12 h-12 rounded-2xl ${cat.bg} flex items-center justify-center transition-all duration-500 group-hover:scale-110`}>
                  {cat.name === "Languages" && <Terminal size={24} />}
                  {cat.name === "Frontend" && <Globe size={24} />}
                  {cat.name === "Backend" && <Database size={24} />}
                  {cat.name === "AI" && <BrainCircuit size={24} />}
                  {cat.name === "Tools" && <Cloud size={24} />}
                </div>
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.filter(s => s.category === cat.name).map(skill => (
                  <span key={skill.name} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 flex items-center gap-2 hover:bg-white/10 hover:text-white transition-all duration-300 cursor-default">
                    <span className={cat.color}>{skill.icon}</span> {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects: Project[] = [
    {
      title: "DovesMind",
      category: "AI Knowledge Platform",
      description: "DovesMind is an intelligent digital platform designed to provide structured knowledge, insights, and AI-assisted learning experiences. The platform integrates modern software architecture with artificial intelligence to help users access and interact with information more effectively.",
      image: "https://picsum.photos/seed/dovesmind/800/500",
      tags: ["Python", "AI APIs", "Modern Web Frameworks"],
      features: [
        "AI-assisted knowledge discovery",
        "Smart search and recommendation system",
        "Modern responsive user interface",
        "Scalable architecture for digital knowledge systems"
      ],
      primaryButton: { label: "View Project", href: "#" },
      secondaryButton: { label: "View Case Study", href: "#" }
    },
    {
      title: "XUM AI",
      category: "AI Platform / Intelligent Tools",
      description: "XUM AI is an artificial intelligence platform designed to provide intelligent automation and AI-powered solutions for modern digital workflows. The system enables users to leverage AI capabilities for productivity, content generation, and smart digital interactions.",
      image: "https://picsum.photos/seed/xumai/800/500",
      tags: ["Python", "Machine Learning Integrations", "Cloud Infrastructure"],
      features: [
        "AI-powered assistant tools",
        "Automated content generation",
        "Smart workflow automation",
        "Scalable AI integrations"
      ],
      primaryButton: { label: "Live Demo", href: "#" },
      secondaryButton: { label: "View Project", href: "#" }
    },
    {
      title: "Linguallink AI",
      category: "AI Language Application",
      description: "Linguallink AI is a language intelligence platform designed to help users communicate and learn languages through AI-powered translation and linguistic assistance tools. The platform focuses on breaking communication barriers by enabling intelligent language interaction.",
      image: "https://picsum.photos/seed/linguallink/800/500",
      tags: ["NLP", "AI APIs", "Web Platform Architecture"],
      features: [
        "AI language translation",
        "Smart linguistic assistance",
        "Multilingual communication tools",
        "User-friendly interface for global accessibility"
      ],
      primaryButton: { label: "View Project", href: "#" },
      secondaryButton: { label: "Learn More", href: "#" }
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
            <p className="text-slate-400 max-w-xl">This section highlights some of the intelligent systems and applications built by Nwosu Paul, demonstrating his ability to design, build, and deploy scalable software and AI-powered platforms.</p>
          </div>
          <a href="#" className="text-primary font-medium flex items-center gap-2 hover:underline">
            View all projects <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-3xl overflow-hidden bg-card border border-white/5 hover:border-primary/30 transition-all flex flex-col"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-dark/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-primary">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-display font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed">{project.description}</p>

                <div className="space-y-2 mb-6 flex-grow">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Key Features</p>
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 py-1 rounded bg-white/5 border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a href={project.primaryButton.href} className="flex-1 py-3 rounded-xl bg-primary text-white text-xs font-bold text-center hover:bg-primary/80 transition-colors flex justify-center items-center gap-2">
                      {project.primaryButton.label} <ExternalLink size={14} />
                    </a>
                    <a href={project.secondaryButton.href} className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold text-center hover:bg-white/10 transition-colors flex justify-center items-center gap-2">
                      <Github size={14} /> {project.secondaryButton.label}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "AI Application Development",
      description: "Building AI-powered tools and intelligent automation systems tailored to your specific needs.",
      icon: <BrainCircuit size={32} />,
      color: "text-violet-400",
      bg: "bg-violet-400/10",
      border: "group-hover:border-violet-400/50",
      glow: "group-hover:shadow-[0_0_40px_-15px_rgba(167,139,250,0.4)]"
    },
    {
      title: "Software Development",
      description: "Designing and building scalable web applications and software platforms using modern technologies.",
      icon: <Code2 size={32} />,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "group-hover:border-blue-400/50",
      glow: "group-hover:shadow-[0_0_40px_-15px_rgba(96,165,250,0.4)]"
    },
    {
      title: "AI Integration",
      description: "Seamlessly integrating AI features and models into your existing software systems to enhance capability.",
      icon: <Sparkles size={32} />,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "group-hover:border-amber-400/50",
      glow: "group-hover:shadow-[0_0_40px_-15px_rgba(251,191,36,0.4)]"
    },
    {
      title: "Technical Consulting",
      description: "Providing technical expertise for startups and businesses building innovative technology products.",
      icon: <MessageSquare size={32} />,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "group-hover:border-emerald-400/50",
      glow: "group-hover:shadow-[0_0_40px_-15px_rgba(52,211,153,0.4)]"
    }
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Professional <span className="text-primary">Services</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Specialized engineering services to help you build the future of technology.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`p-8 rounded-3xl bg-card border border-white/5 transition-all duration-500 group ${service.border} ${service.glow}`}
            >
              <div className={`w-16 h-16 rounded-2xl ${service.bg} flex items-center justify-center ${service.color} mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                {service.icon}
              </div>
              <h3 className={`text-xl font-display font-bold mb-4 transition-colors duration-300 group-hover:text-white`}>{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed transition-colors duration-300 group-hover:text-slate-300">{service.description}</p>
              
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className={`text-xs font-bold uppercase tracking-widest ${service.color}`}>Learn More</span>
                <ArrowRight size={16} className={service.color} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Understanding the problem", desc: "Deep dive into requirements and user needs." },
    { title: "Designing system architecture", desc: "Planning scalable and efficient technical structures." },
    { title: "Development and testing", desc: "Agile building with rigorous quality assurance." },
    { title: "Deployment and optimization", desc: "Launching and fine-tuning for peak performance." }
  ];

  return (
    <section className="py-24 px-6 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Work <span className="text-primary">Process</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">My systematic approach to engineering high-quality digital solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-white font-display font-bold text-2xl flex items-center justify-center mx-auto mb-6 relative z-10">
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-[1px] bg-primary/20 -z-0" />
              )}
              <h3 className="text-lg font-display font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-slate-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const testimonials = [
  {
    text: "Paul delivered a powerful AI solution that improved our system significantly. His technical depth and problem-solving skills are exceptional.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    text: "Working with Paul was smooth and seamless. His user-friendly approach made onboarding effortless for the entire team.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Bilal Ahmed",
    role: "IT Manager",
  },
  {
    text: "The support and communication throughout our project was outstanding. Paul ensured everything ran smoothly from start to finish.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
    text: "Paul's seamless integration of AI enhanced our business operations and efficiency. Highly recommend his work for its quality and precision.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Omar Raza",
    role: "CEO",
  },
  {
    text: "His robust engineering skills and quick turnaround transformed our workflow, making us significantly more efficient.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Zainab Hussain",
    role: "Project Manager",
  },
  {
    text: "The implementation exceeded expectations. Paul streamlined our processes, improving overall product performance dramatically.",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Aliza Khan",
    role: "Business Analyst",
  },
  {
    text: "Our platform improved tremendously with Paul's user-friendly designs and AI integrations. We received overwhelmingly positive feedback.",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Farhan Siddiqui",
    role: "Marketing Director",
  },
  {
    text: "Paul delivered a solution that exceeded expectations, understanding our needs deeply and enhancing our operations across the board.",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Sana Sheikh",
    role: "Sales Manager",
  },
  {
    text: "Working with Paul, our online presence and conversions significantly improved, boosting overall business performance.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Hassan Ali",
    role: "E-commerce Manager",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const Testimonials = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="flex justify-center">
            <div className="border border-white/10 py-1 px-4 rounded-lg text-primary text-sm font-medium">Testimonials</div>
          </div>

          <h2 className="text-4xl font-display font-bold tracking-tighter mt-5">
            What Our <span className="text-primary">Clients</span> Say
          </h2>
          <p className="text-center mt-5 text-slate-400">
            See what collaborators and clients have to say about working with me.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold mb-6">Let's <span className="text-primary">Connect</span></h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              Have a project in mind or looking for a technical partner? I'm always open to discussing new opportunities and innovations.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email</p>
                  <p className="text-white font-medium">mvplabx@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Phone</p>
                  <a href="tel:+2348169400427" className="text-white font-medium hover:text-primary transition-colors">+234 816 940 0427</a>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <Github size={20} />, href: "#", label: "GitHub" },
                { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" },
                { icon: <Twitter size={20} />, href: "#", label: "X" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  title={social.label}
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-card border border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Project Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option className="bg-dark">AI Application</option>
                  <option className="bg-dark">Software Development</option>
                  <option className="bg-dark">Consulting</option>
                  <option className="bg-dark">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className="w-full btn-primary flex items-center justify-center gap-2">
                Send Message <Zap size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-display font-bold text-white mb-4">
              NP<span className="text-primary">.</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Software & AI Engineer building intelligent systems and scalable digital platforms.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-300 mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Home", "About", "Skills", "Projects", "Services", "Contact"].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-slate-500 hover:text-white transition-colors">{link}</a>
              ))}
            </div>
          </div>
          {/* Social */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-300 mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: <Github size={18} />, href: "#" },
                { icon: <Linkedin size={18} />, href: "#" },
                { icon: <Twitter size={18} />, href: "#" },
                { icon: <Mail size={18} />, href: "mailto:mvplabx@gmail.com" },
              ].map((social, i) => (
                <a key={i} href={social.href} className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Nwosu Paul. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Portfolio() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

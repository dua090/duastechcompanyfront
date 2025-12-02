import React, { useState, useEffect, useRef } from 'react';
import {
  Code2, Menu, Globe, Smartphone, Cloud, Palette, Cpu, ShieldCheck,
  ArrowRight, Star, MapPin, Mail, Phone, Twitter, Linkedin, Github,
  Send, CheckCircle, X
} from 'lucide-react';
import './App.css'; // Keep the CSS below

// Color class map to avoid dynamic Tailwind class injection (Tailwind purge-friendly)
const colorMap = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600' },
  pink: { bg: 'bg-pink-100', text: 'text-pink-600' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  // Close menu on large screens resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for fade-in-up elements
  useEffect(() => {
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.08 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Keep a snapshot of the form element (avoid synthetic event reuse issues)
    const form = formRef.current;

    // Simulate API call
    setTimeout(() => {
      if (form) form.reset();
      setIsSubmitting(false);
      setShowToast(true);
      // Hide toast after 3s
      setTimeout(() => setShowToast(false), 3000);
    }, 1200);
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="font-sans text-slate-600 antialiased selection:bg-primary-500 selection:text-white">
      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md' : 'bg-white/90 backdrop-blur-md border-b border-slate-100'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex-shrink-0 flex items-center cursor-pointer focus:outline-none"
              aria-label="Go to top"
            >
              <div className="bg-primary-600 p-2 rounded-lg text-white mr-3">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="font-bold text-2xl text-slate-900 tracking-tight">NovaStream</span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => scrollToSection('services')} className="text-slate-600 hover:text-primary-600 font-medium transition">Services</button>
              <button onClick={() => scrollToSection('work')} className="text-slate-600 hover:text-primary-600 font-medium transition">Our Work</button>
              <button onClick={() => scrollToSection('process')} className="text-slate-600 hover:text-primary-600 font-medium transition">Process</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-slate-600 hover:text-primary-600 font-medium transition">Testimonials</button>
              <button onClick={() => scrollToSection('contact')} className="px-5 py-2.5 bg-primary-600 text-black font-medium rounded-full hover:bg-primary-700 transition shadow-lg shadow-primary-500/30">Start a Project</button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(prev => !prev)}
                className="text-slate-900 focus:outline-none p-2 rounded-md"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div id="mobile-menu" className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
          <div className="bg-white border-t border-slate-100 shadow-xl w-full">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Services</button>
              <button onClick={() => scrollToSection('work')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Our Work</button>
              <button onClick={() => scrollToSection('process')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Process</button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Testimonials</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-center px-3 py-3 mt-4 rounded-md text-base font-bold bg-primary-600 text-white hover:bg-primary-700">Start a Project</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden hero-pattern">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-0 left-0 -ml-20 -mt-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-800/60 border border-slate-700 text-primary-200 text-sm font-medium mb-6 fade-in-up">
            <span className="flex h-2 w-2 relative mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Accepting New Clients for 2025
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight fade-in-up" style={{ animationDelay: '0.1s' }}>
            Building Digital Products <br /> for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-500">Visionary Brands</span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
            We are a full-service software agency specializing in scalable web applications, mobile solutions, and enterprise cloud architecture.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button onClick={() => scrollToSection('contact')} className="px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white font-bold rounded-full hover:bg-primary-700 transition transform hover:-translate-y-0.5 shadow-lg shadow-primary-600/30 flex items-center justify-center gap-2">
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => scrollToSection('work')} className="px-6 sm:px-8 py-3 sm:py-4 bg-slate-800 text-white font-bold rounded-full hover:bg-slate-700 transition border border-slate-700 flex items-center justify-center">
              View Case Studies
            </button>
          </div>

          {/* Tech Stack */}
          <div className="mt-12 pt-8 border-t border-slate-800 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-slate-500 text-xs md:text-sm font-medium uppercase tracking-wider mb-4">Trusted Technology Stack</p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 items-center">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="h-8 w-8" loading="lazy" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" className="h-8 w-8" loading="lazy" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="h-8 w-8" loading="lazy" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="NodeJS" className="h-8 w-8" loading="lazy" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" alt="AWS" className="h-8 w-8" loading="lazy" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" alt="Flutter" className="h-8 w-8" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase">Our Expertise</h2>
            <h3 className="mt-2 text-2xl md:text-3xl font-bold text-slate-900">End-to-End Software Solutions</h3>
            <p className="mt-4 text-lg text-slate-600">We don't just write code. We build robust, scalable ecosystems tailored to your business goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard icon={<Globe className="w-6 h-6" />} color="blue" title="Web Development" desc="High-performance React & Next.js applications that are SEO optimized and accessible." />
            <ServiceCard icon={<Smartphone className="w-6 h-6" />} color="purple" title="Mobile Apps" desc="Native and Cross-platform development using Swift, Kotlin, and Flutter for iOS and Android." />
            <ServiceCard icon={<Cloud className="w-6 h-6" />} color="indigo" title="Cloud Infrastructure" desc="Scalable AWS & Azure architecture, serverless deployments, and DevOps automation." />
            <ServiceCard icon={<Palette className="w-6 h-6" />} color="pink" title="Product Design (UI/UX)" desc="User-centric design systems, prototyping, and interfaces that drive conversion." />
            <ServiceCard icon={<Cpu className="w-6 h-6" />} color="green" title="AI & Integration" desc="Leveraging LLMs, machine learning models, and complex API integrations." />
            <ServiceCard icon={<ShieldCheck className="w-6 h-6" />} color="orange" title="Cybersecurity" desc="Security audits, penetration testing, and compliance implementation (GDPR/HIPAA)." />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <StatItem number="50+" label="Enterprise Clients" />
            <StatItem number="120+" label="Projects Delivered" />
            <StatItem number="98%" label="Retention Rate" />
            <StatItem number="5yr" label="Market Excellence" />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-primary-600 font-semibold tracking-wide uppercase">Selected Works</h2>
              <h3 className="mt-2 text-2xl md:text-3xl font-bold text-slate-900">We let our code do the talking.</h3>
            </div>
            <a href="#" className="hidden md:inline-flex items-center text-primary-600 font-semibold hover:text-primary-700">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCard
              img="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80"
              tags={['FinTech', 'React']}
              title="NovaBank Dashboard"
              desc="A comprehensive banking dashboard handling real-time transactions and data visualization for over 50k users."
            />
            <ProjectCard
              img="https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=1400&q=80"
              tags={['E-Commerce', 'Shopify Headless']}
              title="LuxeMarket Mobile"
              desc="A high-conversion headless e-commerce experience with AI-powered product recommendations."
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase">How We Work</h2>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">From Concept to Launch</h3>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
              <ProcessStep number="1" title="Discovery" desc="We analyze your requirements, market fit, and technical feasibility." />
              <ProcessStep number="2" title="Design" desc="Creating intuitive prototypes and system architectures for approval." />
              <ProcessStep number="3" title="Development" desc="Agile sprints with weekly updates. Code is tested and optimized." />
              <ProcessStep number="4" title="Launch" desc="Deployment to cloud, final QA, and post-launch support." />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-slate-900 mb-8">Trusted by Industry Leaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard
              quote="NovaStream completely transformed our legacy systems. The transition was smooth, and the new platform is 3x faster."
              name="James Wilson" role="CTO, FinTech Global"
              img="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
            />
            <TestimonialCard
              quote="Their attention to detail in UI/UX is unmatched. Our app retention rate increased by 40% after the redesign."
              name="Sarah Jenkins" role="Product Lead, HealthPlus"
              img="https://images.unsplash.com/photo-1573496359-136d475583dc?auto=format&fit=crop&w=200&q=80"
            />
            <TestimonialCard
              quote="Professional, timely, and technically brilliant. The team at NovaStream feels like an extension of our own."
              name="Michael Chang" role="CEO, StartUp Inc."
              img="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800 opacity-10 skew-x-12 transform origin-top-right pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="text-white">
              <h2 className="text-primary-400 font-semibold tracking-wide uppercase mb-2">Let's Talk</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to scale your business?</h3>
              <p className="text-slate-400 mb-6 text-lg">Whether you need a new product built from scratch or need to augment your existing team, we are here to help.</p>

              <div className="space-y-6">
                <ContactInfo icon={<MapPin className="w-5 h-5 text-primary-400" />} title="Visit Us" desc={["123 Tech Avenue, Innovation District", "San Francisco, CA 94105"]} />
                <ContactInfo icon={<Mail className="w-5 h-5 text-primary-400" />} title="Email Us" desc={["hello@novastream.tech"]} />
                <ContactInfo icon={<Phone className="w-5 h-5 text-primary-400" />} title="Call Us" desc={["+1 (555) 123-4567"]} />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
              <form ref={formRef} onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input id="name" name="name" type="text" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition" placeholder="John Doe" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input id="email" name="email" type="email" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition" placeholder="john@company.com" required />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="interest" className="block text-sm font-medium text-slate-700 mb-1">I'm interested in...</label>
                  <select id="interest" name="interest" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition">
                    <option>Custom Web Development</option>
                    <option>Mobile App Development</option>
                    <option>Cloud Infrastructure</option>
                    <option>UI/UX Design</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Project Details</label>
                  <textarea id="message" name="message" rows="4" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition" placeholder="Tell us about your project..." required />
                </div>

                <button type="submit" disabled={isSubmitting} className={`w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition ${isSubmitting ? 'opacity-75 cursor-wait' : ''}`}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 pt-10 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center text-white mb-4">
                <Code2 className="w-6 h-6 mr-2 text-primary-500" />
                <span className="font-bold text-lg">NovaStream</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">Building the future of digital experiences with code, creativity, and cloud technology.</p>
              <div className="flex space-x-3">
                <a href="#" className="text-slate-400 hover:text-white transition" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-white transition" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-white transition" aria-label="GitHub"><Github className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-primary-400 transition">About Us</a></li>
                <li><a href="#work" className="hover:text-primary-400 transition">Portfolio</a></li>
                <li><a href="#" className="hover:text-primary-400 transition">Careers</a></li>
                <li><a href="#" className="hover:text-primary-400 transition">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-primary-400 transition">Web Development</a></li>
                <li><a href="#" className="hover:text-primary-400 transition">Mobile Apps</a></li>
                <li><a href="#" className="hover:text-primary-400 transition">Cloud Solutions</a></li>
                <li><a href="#" className="hover:text-primary-400 transition">Consulting</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3">Stay Updated</h4>
              <p className="text-slate-400 text-sm mb-3">Subscribe to our newsletter for the latest tech trends.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }} className="flex gap-2">
                <input type="email" placeholder="Email address" className="bg-slate-800 border-none text-white px-3 py-2 rounded-lg w-full focus:ring-1 focus:ring-primary-500 outline-none" />
                <button className="bg-primary-600 text-white px-3 py-2 rounded-lg hover:bg-primary-700 transition" aria-label="Subscribe">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()} NovaStream Technologies. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast */}
      <div aria-live="polite" className="fixed bottom-6 right-6 transform transition-all duration-300 z-50">
        <div className={`max-w-xs ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} transition-all`}>
          <div className="bg-slate-900 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center border border-slate-700">
            <CheckCircle className="text-green-400 w-6 h-6 mr-3" />
            <div>
              <h4 className="font-bold text-sm">Message Sent!</h4>
              <p className="text-xs text-slate-400">We'll get back to you within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Helper components */

// Service card uses color map for Tailwind friendliness
const ServiceCard = ({ icon, color = 'blue', title, desc }) => {
  const classes = colorMap[color] || colorMap.blue;
  return (
    <div className="group p-6 sm:p-8 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-primary-100">
      <div className={`${classes.bg} ${classes.text} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <h4 className="text-lg font-bold text-slate-900 mb-2">{title}</h4>
      <p className="text-slate-600 text-sm">{desc}</p>
    </div>
  );
};

const StatItem = ({ number, label }) => (
  <div>
    <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-1">{number}</div>
    <div className="text-slate-400 text-sm">{label}</div>
  </div>
);

const ProjectCard = ({ img, tags = [], title, desc }) => (
  <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300">
    <div className="h-56 sm:h-64 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" loading="lazy" />
    </div>
    <div className="p-6">
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        {tags.map((tag, i) => (
          <span key={i} className={`px-2 py-1 text-xs font-semibold rounded-full ${i === 0 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>{tag}</span>
        ))}
      </div>
      <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{title}</h4>
      <p className="text-slate-600 text-sm mb-4">{desc}</p>
      <a href="#" className="inline-flex items-center text-primary-600 font-medium hover:underline">Read Case Study</a>
    </div>
  </div>
);

const ProcessStep = ({ number, title, desc }) => (
  <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-100 shadow-sm text-center md:text-left">
    <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center text-base font-bold mb-3 mx-auto md:mx-0 shadow-lg">{number}</div>
    <h4 className="text-md font-bold text-slate-900 mb-1">{title}</h4>
    <p className="text-slate-600 text-sm">{desc}</p>
  </div>
);

const TestimonialCard = ({ quote, name, role, img }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
    <div className="flex text-yellow-400 mb-3">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4" />)}
    </div>
    <p className="text-slate-700 italic mb-4">"{quote}"</p>
    <div className="flex items-center">
      <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden mr-3 flex-shrink-0">
        <img src={img} alt={name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div>
        <h5 className="font-bold text-slate-900 text-sm">{name}</h5>
        <p className="text-xs text-slate-500">{role}</p>
      </div>
    </div>
  </div>
);

const ContactInfo = ({ icon, title, desc = [] }) => (
  <div className="flex items-start">
    <div className="bg-slate-800 p-2 rounded-lg mr-3 flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-sm text-white mb-1">{title}</h4>
      {desc.map((line, i) => <p key={i} className="text-slate-400 text-sm">{line}</p>)}
    </div>
  </div>
);

export default App;

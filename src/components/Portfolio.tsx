import { motion } from "motion/react";
import { 
  Calendar, 
  Mail, 
  CheckCircle2, 
  LayoutDashboard, 
  MessageSquare, 
  Palette, 
  ArrowRight,
  Linkedin,
  ExternalLink,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-brand-bg/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-semibold text-brand-primary">Karen Joy Doria</a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-brand-accent transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-primary/90 transition-all shadow-md hover:shadow-lg">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-bg border-b border-brand-primary/10 px-6 py-8 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-brand-primary text-white px-6 py-3 rounded-xl text-center font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Hire Me
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 bg-brand-accent/10 text-brand-accent px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
          </span>
          Available for remote work
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-6 text-brand-primary">
          Helping Busy CEOs Stay <span className="italic">Organized</span>, Focused, and Ahead.
        </h1>
        <p className="text-lg text-brand-muted max-w-lg mb-10 leading-relaxed">
          Reliable Executive Assistant supporting startups with admin, operations, and customer experience. I handle the details so you can focus on scaling.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#contact" className="bg-brand-primary text-white px-8 py-4 rounded-full font-medium hover:bg-brand-primary/90 transition-all shadow-lg flex items-center gap-2 group">
            Hire Me <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#portfolio" className="bg-white text-brand-primary border border-brand-primary/10 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-all shadow-sm">
            View My Work
          </a>
        </div>
        
        <div className="mt-12 flex items-center gap-8 border-t border-brand-primary/5 pt-8">
          <div>
            <p className="text-2xl font-serif font-bold text-brand-primary">30%</p>
            <p className="text-xs text-brand-muted uppercase tracking-wider">Response Time Improvement</p>
          </div>
          <div className="w-px h-10 bg-brand-primary/10"></div>
          <div>
            <p className="text-2xl font-serif font-bold text-brand-primary">5+</p>
            <p className="text-xs text-brand-muted uppercase tracking-wider">Years Experience</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
          <img 
            src="https://picsum.photos/seed/executive-assistant/800/800" 
            alt="Karen Doria - Executive Assistant" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-4 translate-y-[-50%] glass-card p-4 rounded-2xl z-20 hidden md:block">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-primary">Task Completed</p>
              <p className="text-[10px] text-brand-muted uppercase">Inbox Zero Achieved</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-4xl font-serif mb-8 text-brand-primary">A trusted right-hand for your growing business.</h2>
          <div className="space-y-6 text-brand-muted leading-relaxed">
            <p>
              With a background as an Operations Supervisor and Executive Assistant, I've spent years mastering the art of proactive support. I don't just wait for tasks; I anticipate needs before they become problems.
            </p>
            <p>
              I thrive in high-pressure startup environments where things move fast. My goal is simple: to give you back your most valuable asset—time. Whether it's managing a chaotic inbox or streamlining complex operations, I handle it with precision and a calm demeanor.
            </p>
          </div>
          
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {[
              { title: "Reliability", desc: "I'm there when you need me, every single time." },
              { title: "Trustworthiness", desc: "Confidentiality and integrity are my core values." },
              { title: "Attention to Detail", desc: "Nothing slips through the cracks on my watch." },
              { title: "Proactive Mindset", desc: "I solve problems before you even know they exist." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-primary mb-1">{item.title}</h4>
                  <p className="text-sm text-brand-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="order-1 lg:order-2 relative">
          <div className="bg-brand-bg rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl font-serif mb-6 text-brand-primary italic">Why work with me?</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  <span className="text-brand-accent font-serif text-xl font-bold">01</span>
                </div>
                <p className="text-brand-muted pt-2">I understand the unique pressures of startup founders and CEOs.</p>
              </li>
              <li className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  <span className="text-brand-accent font-serif text-xl font-bold">02</span>
                </div>
                <p className="text-brand-muted pt-2">I bring a strategic operations mindset to everyday administrative tasks.</p>
              </li>
              <li className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  <span className="text-brand-accent font-serif text-xl font-bold">03</span>
                </div>
                <p className="text-brand-muted pt-2">I'm an expert in the tools you already use: Google Workspace, Excel, and Canva.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Executive Support",
      items: ["Email & calendar management", "Inbox organization", "Scheduling & coordination"]
    },
    {
      icon: <LayoutDashboard className="w-6 h-6" />,
      title: "Operations & Admin",
      items: ["Data tracking & reporting (Excel)", "Payroll/admin support", "Process organization"]
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Customer Support",
      items: ["Handling inquiries", "Retention & billing support", "Professional communication"]
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Creative Support",
      items: ["Social media assistance", "Canva design (invitations, posts)", "Basic brand coordination"]
    }
  ];

  return (
    <section id="services" className="section-padding bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif mb-4 text-brand-primary">How I can support you.</h2>
          <p className="text-brand-muted">Comprehensive support tailored to help you reclaim your focus and scale your operations.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5"
            >
              <div className="w-12 h-12 bg-brand-primary/5 text-brand-primary rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif mb-4 text-brand-primary">{service.title}</h3>
              <ul className="space-y-3">
                {service.items.map((item, j) => (
                  <li key={j} className="text-sm text-brand-muted flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-1.5 shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const cases = [
    {
      title: "Customer Support Optimization",
      challenge: "High volume of inquiries causing 48h+ delays.",
      action: "Implemented a tiered response system and standardized templates.",
      result: "Response time improved by 30% and customer satisfaction rose.",
      tag: "Operations"
    },
    {
      title: "Administrative Workflow Improvement",
      challenge: "CEO spending 10+ hours/week on scheduling and inbox management.",
      action: "Created a strict calendar blocking system and inbox filtering rules.",
      result: "CEO reclaimed 8 hours/week for strategic growth tasks.",
      tag: "Executive Support"
    }
  ];

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif mb-4 text-brand-primary">Measurable Impact.</h2>
            <p className="text-brand-muted">A look at how I've helped previous clients streamline their workflows and achieve better results.</p>
          </div>
          <a href="#contact" className="text-brand-primary font-medium flex items-center gap-2 hover:gap-3 transition-all">
            Start your project <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="bg-brand-bg rounded-3xl p-8 md:p-12 transition-all group-hover:shadow-xl border border-transparent group-hover:border-brand-primary/5">
                <div className="mb-6 inline-block px-3 py-1 bg-white rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-accent shadow-sm">
                  {item.tag}
                </div>
                <h3 className="text-2xl font-serif mb-8 text-brand-primary">{item.title}</h3>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold mb-2">The Challenge</p>
                    <p className="text-brand-text">{item.challenge}</p>
                  </div>
                  <div className="w-full h-px bg-brand-primary/5"></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold mb-2">The Action</p>
                    <p className="text-brand-text">{item.action}</p>
                  </div>
                  <div className="w-full h-px bg-brand-primary/5"></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold mb-2">The Result</p>
                    <p className="text-brand-primary font-bold">{item.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Karen is incredibly organized and always ahead of tasks. She transformed our chaotic inbox into a streamlined system that actually works.",
      author: "Sarah J.",
      role: "Founder, TechStart"
    },
    {
      quote: "Reliability is hard to find, but Karen makes it look easy. She's become an indispensable part of my daily operations.",
      author: "Michael R.",
      role: "CEO, GrowthFlow"
    },
    {
      quote: "Her attention to detail is unmatched. I no longer worry about the small things because I know Karen has them covered.",
      author: "Elena T.",
      role: "Operations Director"
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif mb-16 text-center italic">What my partners say.</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <div key={i} className="relative">
              <div className="text-6xl font-serif absolute -top-8 -left-4 opacity-20">“</div>
              <p className="text-lg mb-8 relative z-10 leading-relaxed italic">
                {t.quote}
              </p>
              <div>
                <p className="font-bold">{t.author}</p>
                <p className="text-sm opacity-60 uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-serif mb-6 text-brand-primary">Let's Work Together.</h2>
            <p className="text-lg text-brand-muted mb-10 leading-relaxed">
              Looking for a reliable Executive Assistant to support your business? I'm currently accepting new clients for remote partnerships.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center text-brand-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-widest font-bold">Email Me</p>
                  <p className="text-brand-primary font-medium">karendoria51@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center text-brand-primary">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-widest font-bold">Connect</p>
                  <p className="text-brand-primary font-medium text-sm break-all">www.linkedin.com/in/karenjoydoria</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-brand-bg p-8 md:p-12 rounded-3xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-muted mb-2">Name</label>
                  <input type="text" className="w-full bg-white border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-accent transition-all" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-muted mb-2">Email</label>
                  <input type="email" className="w-full bg-white border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-accent transition-all" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-muted mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-accent transition-all" placeholder="How can I help you?"></textarea>
              </div>
              <button className="w-full bg-brand-primary text-white py-4 rounded-xl font-medium hover:bg-brand-primary/90 transition-all shadow-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-brand-primary/5 bg-brand-bg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <p className="font-serif text-2xl font-semibold text-brand-primary">Karen Joy Doria</p>
          <p className="text-sm text-brand-muted mt-2">© 2026 Karen Joy Doria. All rights reserved.</p>
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-sm text-brand-muted hover:text-brand-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-brand-muted hover:text-brand-primary transition-colors">Terms of Service</a>
        </div>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function PortfolioApp() {
  return (
    <div className="min-h-screen selection:bg-brand-accent/30">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

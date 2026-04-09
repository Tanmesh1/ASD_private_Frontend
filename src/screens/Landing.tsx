import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Bell, Package, Send, CheckCircle, BellRing, BarChart3, Cloud } from 'lucide-react';
import { useUser } from '../hooks/useUser';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass-nav flex justify-between items-center w-full px-6 md:px-12 py-4 h-20 border-b border-on-surface/5">
    <div className="flex items-center gap-12">
      <span className="text-xl font-black text-primary tracking-tighter">ATELIER</span>
      <div className="hidden md:flex gap-8">
        {['Collections', 'Archives', 'Settings'].map((item) => (
          <a
            key={item}
            className="text-on-surface-variant hover:text-primary font-medium text-sm tracking-wide transition-colors duration-300"
            href="#"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
    <div className="flex items-center gap-6">
      <div className="hidden md:flex items-center gap-4 text-on-surface">
        <Search className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
        <Bell className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
      </div>
      <Link
        to="/login"
        className="bg-primary-container text-on-primary px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary transition-all duration-300 shadow-sm active:scale-95"
      >
        Get Started
      </Link>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary-fixed rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-surface-container-low rounded-full blur-[100px]"></div>
    </div>

    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 max-w-5xl w-full text-center space-y-8"
    >
      <div className="inline-flex items-center px-3 py-1 bg-surface-container-low rounded-full space-x-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
        <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-on-surface-variant">The Digital Atelier for Curators</span>
      </div>
      <h1 className="text-5xl md:text-8xl font-black text-on-surface tracking-tighter leading-[0.95] max-w-4xl mx-auto">
        Curate Your Inventory with Precision
      </h1>
      <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-medium leading-relaxed">
        A high-end digital ecosystem to manage, catalog, and share your exclusive collections via WhatsApp with effortless professional elegance.
      </p>
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
        <Link
          to="/login"
          className="w-full sm:w-auto px-10 py-5 bg-primary text-on-primary rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-primary-container/20 transition-all duration-300 active:scale-95"
        >
          Get Started
        </Link>
        <Link
          to="/register"
          className="w-full sm:w-auto px-10 py-5 bg-transparent text-primary font-bold text-lg hover:bg-surface-container-low transition-colors duration-300 rounded-lg"
        >
          Create Account
        </Link>
      </div>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="relative z-10 mt-24 w-full max-w-7xl px-6 grid grid-cols-12 gap-6"
    >
      <div className="col-span-12 md:col-span-7 bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_12px_40px_rgba(20,27,43,0.04)] h-[400px]">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFltoFjxQwCOtlVuNNwXw8jWWScEm9cNnoOJOkkxD7J3R3LwuuyzfK2fYPukgXvxKnf6ucMavpwv5FI3HuYWOz2P8vU19dV9ICjF5y0DSNrxOzDA-rDxPMZ2dK6gBHJ0YLbK4o2zseSVJgz8OF51YLfO2Z0FQCLJoSjx84XKtZ_ssKcGmDxkFsaxcyCPX_Ro3XCt8F8Pe9iEi9UE_KVgL25CHHTBcfGcGnU2ElxB_jJbDCod83rZMs7BJbIMnJjRATulI5RUhzKgs" 
          alt="Luxury watch display"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="col-span-12 md:col-span-5 flex flex-col gap-6">
        <div className="bg-white p-8 rounded-xl flex-1 shadow-[0_12px_40px_rgba(20,27,43,0.04)] flex flex-col justify-center">
          <div className="text-primary-container mb-4">
            <Package className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold tracking-tight mb-2">Automated Archiving</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed">Systematic organization that mirrors the physical experience of a luxury boutique archive.</p>
        </div>
        <div className="bg-primary-container p-8 rounded-xl flex-1 shadow-lg flex items-center justify-between text-white">
          <div>
            <h3 className="text-xl font-bold tracking-tight">WhatsApp Export</h3>
            <p className="text-on-primary-container text-sm">Direct sharing with premium layout.</p>
          </div>
          <Send className="w-10 h-10 opacity-50" />
        </div>
      </div>
    </motion.div>
  </section>
);

const FeatureManagement = () => (
  <section className="py-32 px-6 md:px-12 bg-white">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2 space-y-8"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary-container px-4 py-1 bg-primary-fixed rounded-full">Inventory Control</span>
        <h2 className="text-4xl md:text-6xl font-black text-on-surface tracking-tighter leading-tight">Effortless Management</h2>
        <p className="text-lg text-on-surface-variant leading-relaxed">
          Say goodbye to spreadsheets. Atelier provides a tactile, visual interface for managing your most precious inventory items. Every entry is a curated record, every search is instantaneous.
        </p>
        <div className="grid grid-cols-2 gap-8 pt-4">
          <div className="space-y-2">
            <p className="text-3xl font-black text-primary">0.2s</p>
            <p className="text-xs uppercase tracking-tighter text-on-surface-variant font-bold">Search Latency</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-black text-primary">∞</p>
            <p className="text-xs uppercase tracking-tighter text-on-surface-variant font-bold">Item Archival</p>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2"
      >
        <div className="aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden p-12">
          <div className="w-full h-full bg-white rounded-lg shadow-2xl overflow-hidden relative">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpoh79XHzaVJqsebwPNDHW0YyPllPBoigFH-8gQmE3djCIAYrQlRBhXvkmPsh4Ziivcy0UOfs2nYQ6DKUAh1Ov23rLCLFPYb8C8qMfGSwkluzhC3FZjqHN0rvlFWtagniEDiKkRTh1nWo1N9pJ8iEkmy6WzdIFp6T6Tzp2dOeH0Q7XcEQqb8uOlFEQdH0_UuX3jY1NV88RH0utq771ySOvugoH2oZNmIg3XzxC5sSutsQvIzIOTF3ClsX5O8MexoW3J2vtLdFTmTY" 
              alt="Luxury flat lay"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const FeatureSharing = () => (
  <section className="py-32 px-6 md:px-12 bg-surface">
    <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2 relative"
      >
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-fixed rounded-full blur-3xl opacity-30"></div>
        <div className="bg-surface-container-lowest rounded-2xl shadow-xl p-6 md:p-12 relative z-10">
          <div className="space-y-4">
            <div className="flex items-center gap-4 border-b border-on-surface/5 pb-4">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white">
                <Send className="w-5 h-5" />
              </div>
              <span className="font-bold">WhatsApp Curator Export</span>
            </div>
            <div className="bg-surface-container-low p-4 rounded-lg italic text-on-surface-variant text-sm">
              "Our new collection is now available. View the full catalog here: [Link]"
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square bg-surface-container-low rounded"></div>
              <div className="aspect-square bg-surface-container-low rounded"></div>
              <div className="aspect-square bg-surface-container-low rounded"></div>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2 space-y-8"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary-container px-4 py-1 bg-primary-fixed rounded-full">Instant Sharing</span>
        <h2 className="text-4xl md:text-6xl font-black text-on-surface tracking-tighter leading-tight">WhatsApp-First Sharing</h2>
        <p className="text-lg text-on-surface-variant leading-relaxed">
          Communication is luxury. We've optimized the sharing experience to feel like a personal concierge service. Send stunning product summaries directly to your clients' WhatsApp in one tap.
        </p>
        <ul className="space-y-4 pt-4">
          {[
            'One-click catalog generation',
            'Custom curated messaging templates',
            'Client-ready image optimization'
          ].map((text) => (
            <li key={text} className="flex items-center gap-3 font-semibold text-primary">
              <CheckCircle className="w-5 h-5 text-primary-container" />
              {text}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);

const FeatureAlerts = () => (
  <section className="py-32 px-6 md:px-12 bg-white text-center">
    <div className="max-w-4xl mx-auto space-y-12">
      <span className="text-[10px] font-bold uppercase tracking-widest text-primary-container px-4 py-1 bg-primary-fixed rounded-full">Never Miss a Pulse</span>
      <h2 className="text-4xl md:text-7xl font-black text-on-surface tracking-tighter">Real-time Alerts</h2>
      <p className="text-xl text-on-surface-variant max-w-2xl mx-auto font-medium">
        Inventory dynamics change in seconds. Receive instantaneous notifications for stock shifts, curation updates, and client engagement.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
        {[
          { icon: BellRing, title: 'Stock Watch', desc: 'Intelligent low-inventory triggers for exclusive items.' },
          { icon: BarChart3, title: 'Demand Insight', desc: 'Alerts when specific collections gain traction.' },
          { icon: Cloud, title: 'Cloud Sync', desc: 'Real-time updates across all curator devices.' }
        ].map((item, i) => (
          <motion.div 
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-10 bg-surface rounded-2xl space-y-4 hover:shadow-lg transition-shadow duration-300 group"
          >
            <div className="text-primary-container flex justify-center group-hover:scale-110 transition-transform duration-300">
              <item.icon className="w-10 h-10" />
            </div>
            <h4 className="font-bold text-xl">{item.title}</h4>
            <p className="text-sm text-on-surface-variant">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24 px-6 md:px-12 bg-primary text-white relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <img 
        className="w-full h-full object-cover grayscale" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbwLCB0TiICFhXWKH4ezEKRPofVYsejm8hBZAwytPT9vnkDkL1SUnEs4xQsDMzKcZQFhzSf9-VDAd-9KQlBi4ZtLxDlgZG53YH_ulFdeJON4bCph5kN-ZsBgvf0yiDA4ir6NZ1QcImg8rTmkbS_A3QBNkonoGCwBf0VvxE0e6Hc84-gy2f84rr3Sh_HH551_AwWphb08oD2KdpH2WsdInYzJxss5RzcEJ2zqnm4FfEp3TFoYhWRhsMfRe1Yzw595NGP2-GvqpOia0" 
        alt="Showroom background"
        referrerPolicy="no-referrer"
      />
    </div>
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="max-w-5xl mx-auto text-center relative z-10 space-y-10"
    >
      <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-none">Ready to Curate?</h2>
      <p className="text-xl text-primary-fixed/80 max-w-2xl mx-auto">Join the elite network of curators using Atelier to transform their inventory into an editorial masterpiece.</p>
      <Link
        to="/register"
        className="px-12 py-6 bg-white text-primary font-black text-xl rounded-lg hover:scale-105 transition-transform duration-300 inline-flex items-center justify-center"
      >
        Join the Atelier
      </Link>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer className="w-full py-12 bg-surface-container-low flex flex-col md:flex-row justify-between items-center px-6 md:px-12">
    <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
      <p className="text-[10px] uppercase tracking-[0.05em] text-on-surface-variant/60">© 2024 Atelier Inventory. All rights reserved.</p>
    </div>
    <div className="flex gap-8">
      {['Terms', 'Privacy', 'Contact', 'Support'].map((item) => (
        <a 
          key={item}
          className="text-[10px] uppercase tracking-[0.05em] text-on-surface-variant/60 hover:text-primary transition-colors" 
          href="#"
        >
          {item}
        </a>
      ))}
    </div>
  </footer>
);

export default function Landing() {
  const { user, isLoading } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, isLoading, navigate]);

  if (isLoading || user) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeatureManagement />
      <FeatureSharing />
      <FeatureAlerts />
      <CTASection />
      <Footer />
    </div>
  );
}

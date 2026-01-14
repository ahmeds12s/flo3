
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Rocket, ArrowRight, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import { NAVIGATION } from '../constants';
import { Button } from './UI';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAdminPath = location.pathname.startsWith('/admin');

  if (isAdminPath) return <>{children}</>;

  return (
    <div className="min-h-screen flex flex-col">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-md py-3 border-b border-white/5' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/40">
              <Rocket size={20} className="text-white fill-white/20" />
            </div>
            <span className="text-2xl font-black tracking-tighter">FLO<span className="text-indigo-500">.</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAVIGATION.map((item) => (
              <Link 
                key={item.name} 
                to={item.href} 
                className="text-slate-300 hover:text-white font-medium text-sm transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact">
              <Button size="sm">Get Started</Button>
            </Link>
            <Link to="/admin" className="text-xs text-slate-500 hover:text-slate-300">Admin Login</Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-200" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-slate-900 border-b border-white/5 p-6 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200">
            {NAVIGATION.map((item) => (
              <Link key={item.name} to={item.href} className="text-lg font-semibold" onClick={() => setIsMobileMenuOpen(false)}>
                {item.name}
              </Link>
            ))}
            <Link to="/admin" className="text-sm text-slate-400">Admin Area</Link>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-24">
        {children}
      </main>

      <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <Rocket size={24} className="text-indigo-500" />
                <span className="text-2xl font-black tracking-tighter">FLO<span className="text-indigo-500">.</span></span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                The next generation marketing agency. We build brand authorities and scale businesses using high-performance strategies and AI-driven insights.
              </p>
              <div className="flex gap-4">
                <Instagram className="w-5 h-5 text-slate-400 hover:text-indigo-400 cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-slate-400 hover:text-indigo-400 cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-slate-400 hover:text-indigo-400 cursor-pointer transition-colors" />
                <Github className="w-5 h-5 text-slate-400 hover:text-indigo-400 cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6">Services</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link to="/services/seo" className="hover:text-indigo-400">SEO Strategy</Link></li>
                <li><Link to="/services/ppc" className="hover:text-indigo-400">PPC Management</Link></li>
                <li><Link to="/services/social" className="hover:text-indigo-400">Social Media Growth</Link></li>
                <li><Link to="/services/brand" className="hover:text-indigo-400">Brand Identity</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link to="/about" className="hover:text-indigo-400">About Us</Link></li>
                <li><Link to="/portfolio" className="hover:text-indigo-400">Portfolio</Link></li>
                <li><Link to="/blog" className="hover:text-indigo-400">Agency Blog</Link></li>
                <li><Link to="/careers" className="hover:text-indigo-400">Careers</Link></li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
              <h4 className="font-bold text-white mb-4">Start a Project</h4>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">Ready to elevate your digital presence? Send us a message today.</p>
              <Link to="/contact">
                <Button variant="primary" size="sm" className="w-full">
                  Contact Us <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-4">
            <p className="text-slate-500 text-xs">© 2024 FLO Agency. All rights reserved.</p>
            <div className="flex gap-8 text-xs text-slate-500">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

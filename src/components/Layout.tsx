import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { CONFIG } from '../config/constants';
import ChatWidget from './ChatWidget';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '/contact' },
];

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-slate-200/50 border-b border-slate-200/60'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-app">
          <div className="flex items-center justify-between h-18 md:h-20 py-4">
            <Link to="/" className="flex items-center gap-3 group">
              {/* Logo Icon */}
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-xl group-hover:shadow-primary-500/40 transition-all duration-300">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12L9 16L19 8" />
                  </svg>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent-500 rounded-full border-2 border-white" />
              </div>

              {/* Logo Text */}
              <div className="hidden sm:block">
                <span className="font-display font-bold text-xl bg-gradient-to-r from-primary-600 to-navy-700 bg-clip-text text-transparent">
                  WHIZPOINT
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-medium tracking-widest text-slate-400 uppercase">Solutions</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                </div>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    (item.href === '/' && location.pathname === '/') ||
                    (item.href !== '/' && location.pathname.startsWith(item.href))
                      ? 'text-primary-600 bg-primary-50 shadow-sm'
                      : 'text-navy-600 hover:text-navy-900 hover:bg-slate-100'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a
                href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-50 text-green-700 font-medium text-sm hover:bg-green-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${CONFIG.BUSINESS_PHONE.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{CONFIG.BUSINESS_PHONE}</span>
              </a>
            </div>

            <button
              type="button"
              className="md:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-navy-700" />
              ) : (
                <Menu className="w-6 h-6 text-navy-700" />
              )}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-lg animate-slide-down">
            <div className="container-app py-4 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    (item.href === '/' && location.pathname === '/') ||
                    (item.href !== '/' && location.pathname.startsWith(item.href))
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-navy-600 hover:bg-slate-50'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-slate-100 mt-3 space-y-2">
                <a
                  href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-50 text-green-700"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">Chat on WhatsApp</span>
                </a>
                <a
                  href={`tel:${CONFIG.BUSINESS_PHONE.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 px-4 py-3 text-navy-600"
                >
                  <Phone className="w-5 h-5" />
                  <span>{CONFIG.BUSINESS_PHONE}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gradient-to-b from-navy-900 to-slate-900 text-slate-300">
        <div className="container-app py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12L9 16L19 8" />
                  </svg>
                </div>
                <div>
                  <span className="font-display font-bold text-2xl text-white">WHIZPOINT</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm tracking-widest text-slate-400 uppercase">Solutions</span>
                    <div className="w-2 h-2 rounded-full bg-accent-500" />
                  </div>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed max-w-md mb-8">
                Your trusted partner for digital services in Kenya. We provide professional,
                fast, and secure services for KRA, eCitizen, NTSA, business registration, and
                50+ government and business portals.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                  <span className="text-accent-400">10,000+</span> Clients Served
                </div>
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                  <span className="text-primary-400">SSL</span> Secured
                </div>
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                  <span className="text-amber-400">24/7</span> Support
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display font-semibold text-white mb-6 text-lg">Quick Links</h3>
              <ul className="space-y-3">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link to={item.href} className="text-slate-400 hover:text-primary-400 transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/legal-policy" className="text-slate-400 hover:text-primary-400 transition-colors">
                    Legal Policy
                  </Link>
                </li>
                <li>
                  <Link to="/security-policy" className="text-slate-400 hover:text-primary-400 transition-colors">
                    Security Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display font-semibold text-white mb-6 text-lg">Get in Touch</h3>
              <div className="space-y-4">
                <a
                  href={`tel:${CONFIG.BUSINESS_PHONE.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-primary-400 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>{CONFIG.BUSINESS_PHONE}</span>
                </a>
                <a
                  href={`mailto:${CONFIG.BUSINESS_EMAIL}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-primary-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>{CONFIG.BUSINESS_EMAIL}</span>
                </a>
                <div className="flex items-center gap-3 text-slate-400">
                  <MapPin className="w-5 h-5" />
                  <span>{CONFIG.BUSINESS_LOCATION}</span>
                </div>
                <a
                  href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors mt-4"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                {new Date().getFullYear()} {CONFIG.BUSINESS_NAME}. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  to="/legal-policy"
                  className="text-sm text-slate-500 hover:text-primary-400 transition-colors"
                >
                  Legal Policy
                </Link>
                <Link
                  to="/security-policy"
                  className="text-sm text-slate-500 hover:text-primary-400 transition-colors"
                >
                  Security Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}

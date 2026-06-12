import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  MessageCircle,
  Shield,
  FileText,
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
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/60'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-app">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-navy-700 flex items-center justify-center shadow-lg shadow-primary-600/20">
                <span className="text-white font-display font-bold text-lg">W</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-semibold text-navy-900 group-hover:text-primary-600 transition-colors">
                  {CONFIG.BUSINESS_NAME.split(' ')[0]}
                </span>
                <span className="text-slate-400 text-sm block -mt-0.5">
                  Digital Solutions
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    (item.href === '/' && location.pathname === '/') ||
                    (item.href !== '/' && location.pathname.startsWith(item.href))
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-navy-600 hover:text-navy-900 hover:bg-slate-100'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${CONFIG.BUSINESS_PHONE.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-sm text-navy-600 hover:text-primary-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{CONFIG.BUSINESS_PHONE}</span>
              </a>
            </div>

            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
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
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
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
              <div className="pt-3 border-t border-slate-100 mt-3">
                <a
                  href={`tel:${CONFIG.BUSINESS_PHONE.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 px-4 py-3 text-navy-600"
                >
                  <Phone className="w-4 h-4" />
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

      <footer className="bg-navy-900 text-slate-300">
        <div className="container-app py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <span className="text-white font-display font-bold text-lg">W</span>
                </div>
                <span className="font-display font-semibold text-white text-lg">
                  {CONFIG.BUSINESS_NAME}
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                Your trusted partner for digital services in Kenya. We provide professional,
                fast, and secure services for KRA, eCitizen, NTSA, business registration, and
                more.
              </p>
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-primary-400" />
                  <span>{CONFIG.BUSINESS_PHONE}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-primary-400" />
                  <span>{CONFIG.BUSINESS_EMAIL}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-primary-400" />
                  <span>{CONFIG.BUSINESS_LOCATION}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-sm hover:text-primary-400 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm hover:text-primary-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/legal-policy"
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    Legal Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/security-policy"
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    Security Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-white mb-4">Popular Services</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/services/kra-pin-registration-individual"
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    KRA PIN Registration
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/kra-nil-returns-filing"
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    KRA Nil Returns
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/business-name-registration"
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    Business Registration
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/certificate-good-conduct"
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    Good Conduct Certificate
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-navy-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-400">
                {new Date().getFullYear()} {CONFIG.BUSINESS_NAME}. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  to="/legal-policy"
                  className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                >
                  Legal Policy
                </Link>
                <Link
                  to="/security-policy"
                  className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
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

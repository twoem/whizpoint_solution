import WhatsAppConfig from "./WhatsAppConfig";
import { useState, useEffect } from 'react';
import { Navigate, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  MessageSquare,
  CreditCard,
  Mail,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  User,
} from 'lucide-react';
import { CONFIG } from '../../config/constants';
import AdminOverview from './AdminOverview';
import SEOManager from './SEOManager';
import ChatMonitor from './ChatMonitor';
import MpesaLedger from './MpesaLedger';
import ContactMessages from './ContactMessages';

const sidebarItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, color: 'text-primary-500' },
  { name: 'Contact Messages', href: '/admin/messages', icon: Mail, color: 'text-accent-500' },
  { name: 'Live Chats', href: '/admin/chats', icon: MessageSquare, color: 'text-blue-500' },
  { name: 'SEO Manager', href: '/admin/seo', icon: Search, color: 'text-violet-500' },
  { name: 'M-Pesa Ledger', href: '/admin/mpesa', icon: CreditCard, color: 'text-amber-500' },
];

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const authenticated = localStorage.getItem('admin_authenticated') === 'true';
    setIsAuthenticated(authenticated);
    setChecking(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    window.location.href = '/admin/login';
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-navy-900 to-slate-900 transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-20 px-6 border-b border-navy-800">
          <Link to="/admin" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12L9 16L19 8" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-white text-lg">Admin</span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-400">Panel</span>
                <Sparkles className="w-3 h-3 text-amber-400" />
              </div>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => {
            const isActive =
              item.href === '/admin'
                ? location.pathname === '/admin'
                : location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500/20 to-primary-600/20 text-white border border-primary-500/30'
                    : 'text-slate-400 hover:bg-navy-800/50 hover:text-white'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? item.color : 'group-hover:' + item.color}`} />
                <span className="flex-1">{item.name}</span>
                {isActive && <ChevronRight className="w-4 h-4 text-primary-400" />}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-navy-800">
          <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-navy-800/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Administrator</p>
              <p className="text-xs text-slate-400">admin@whizpoint.app</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 w-full transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200 h-16 flex items-center px-4 lg:px-8">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 mr-4">
            <Menu className="w-5 h-5 text-navy-700" />
          </button>
          <div className="flex-1">
            <h1 className="font-display font-semibold text-navy-800 text-lg">
              {sidebarItems.find((i) =>
                i.href === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(i.href)
              )?.name || 'Admin Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" target="_blank" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View Site
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Routes>
            <Route index element={<AdminOverview />} />
            <Route path="messages" element={<ContactMessages />} />
            <Route path="chats" element={<ChatMonitor />} />
            <Route path="seo" element={<SEOManager />} />
            <Route path="mpesa" element={<MpesaLedger />} />
            <Route path="whatsapp" element={<WhatsAppConfig />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

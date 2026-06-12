import { useState, useEffect } from 'react';
import { Navigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  MessageSquare,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  FileText,
  Users,
  TrendingUp,
  DollarSign,
} from 'lucide-react';
import { CONFIG } from '../../config/constants';
import AdminOverview from './AdminOverview';
import SEOManager from './SEOManager';
import ChatMonitor from './ChatMonitor';
import MpesaLedger from './MpesaLedger';

const sidebarItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'SEO Manager', href: '/admin/seo', icon: Search },
  { name: 'Live Chats', href: '/admin/chats', icon: MessageSquare },
  { name: 'M-Pesa Ledger', href: '/admin/mpesa', icon: CreditCard },
];

export default function AdminDashboard() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isAuthenticated = localStorage.getItem('admin_authenticated') === 'true';

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    window.location.href = '/admin/login';
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-navy-900 transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">W</span>
            </div>
            <span className="font-display font-semibold text-white">Admin</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-navy-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-navy-800 hover:text-white w-full transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-16 flex items-center px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 mr-4"
          >
            <Menu className="w-5 h-5 text-navy-700" />
          </button>
          <div className="flex-1">
            <h1 className="font-display font-semibold text-navy-800">
              {sidebarItems.find((i) =>
                i.href === '/admin'
                  ? location.pathname === '/admin'
                  : location.pathname.startsWith(i.href)
              )?.name || 'Admin Dashboard'}
            </h1>
          </div>
          <div className="text-sm text-slate-600">
            {CONFIG.BUSINESS_NAME}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6">
          <Routes>
            <Route index element={<AdminOverview />} />
            <Route path="seo" element={<SEOManager />} />
            <Route path="chats" element={<ChatMonitor />} />
            <Route path="mpesa" element={<MpesaLedger />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

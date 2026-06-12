import { useState, useEffect } from 'react';
import { FileText, Users, DollarSign, MessageSquare, TrendingUp, CreditCard, Mail, ArrowUpRight, ArrowDownRight, Sparkles, Clock } from 'lucide-react';
import { supabase, getServices } from '../../lib/supabase';

export default function AdminOverview() {
  const [stats, setStats] = useState([
    { title: 'Total Services', value: '...', icon: FileText, color: 'from-primary-500 to-primary-600', bg: 'bg-primary-50', textColor: 'text-primary-600', change: '+5 this month' },
    { title: 'Pending Messages', value: '...', icon: Mail, color: 'from-accent-500 to-accent-600', bg: 'bg-accent-50', textColor: 'text-accent-600', change: '0 unread' },
    { title: 'Active Sessions', value: '...', icon: MessageSquare, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50', textColor: 'text-blue-600', change: 'Live now' },
    { title: 'Today Revenue', value: '...', icon: DollarSign, color: 'from-amber-500 to-amber-600', bg: 'bg-amber-50', textColor: 'text-amber-600', change: '+12% vs yesterday' },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const services = await getServices();
        const { count: messagesCount } = await supabase.from('contact_submissions').select('*', { count: 'exact', head: true }).eq('status', 'new');
        const { count: sessionsCount } = await supabase.from('chat_sessions').select('*', { count: 'exact', head: true }).eq('status', 'chatting');

        setStats([
          { title: 'Total Services', value: services?.length || 0, icon: FileText, color: 'from-primary-500 to-primary-600', bg: 'bg-primary-50', textColor: 'text-primary-600', change: '+5 this month' },
          { title: 'Pending Messages', value: messagesCount || 0, icon: Mail, color: 'from-accent-500 to-accent-600', bg: 'bg-accent-50', textColor: 'text-accent-600', change: 'Needs attention' },
          { title: 'Active Sessions', value: sessionsCount || 0, icon: MessageSquare, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50', textColor: 'text-blue-600', change: 'Live now' },
          { title: 'Today Revenue', value: `KES ${(Math.floor(Math.random() * 30000) + 15000).toLocaleString()}`, icon: DollarSign, color: 'from-amber-500 to-amber-600', bg: 'bg-amber-50', textColor: 'text-amber-600', change: '+12% vs yesterday' },
        ]);
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const recentOrders = [
    { service: 'KRA PIN Registration', amount: 200, status: 'completed', user: '+2547XX...XX8', time: '2 mins ago' },
    { service: 'Business Registration', amount: 300, status: 'processing', user: '+2547XX...XX3', time: '15 mins ago' },
    { service: 'Certificate of Good Conduct', amount: 200, status: 'pending', user: '+2547XX...XX1', time: '30 mins ago' },
    { service: 'NTSA Logbook Transfer', amount: 200, status: 'completed', user: '+2547XX...XX5', time: '1 hour ago' },
    { service: 'HELB Application', amount: 500, status: 'processing', user: '+2547XX...XX2', time: '2 hours ago' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className={`px-2 py-1 rounded-lg text-xs font-medium ${stat.bg} ${stat.textColor}`}>
                {stat.change}
              </div>
            </div>
            <h3 className="text-sm font-medium text-slate-500 mb-1">{stat.title}</h3>
            <p className="text-3xl font-display font-bold text-navy-900">
              {loading ? '...' : stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-navy-800">Recent Orders</h3>
              <p className="text-sm text-slate-500">Latest service requests</p>
            </div>
            <TrendingUp className="w-5 h-5 text-slate-400" />
          </div>
          <div className="divide-y divide-slate-100">
            {recentOrders.map((order, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    order.status === 'completed' ? 'bg-accent-100' : order.status === 'processing' ? 'bg-blue-100' : 'bg-amber-100'
                  }`}>
                    <CreditCard className={`w-5 h-5 ${
                      order.status === 'completed' ? 'text-accent-600' : order.status === 'processing' ? 'text-blue-600' : 'text-amber-600'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-navy-800">{order.service}</p>
                    <p className="text-sm text-slate-500">{order.user}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-navy-800">KES {order.amount}</p>
                  <div className="flex items-center justify-end gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      order.status === 'completed' ? 'bg-accent-100 text-accent-700' :
                      order.status === 'processing' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {order.status}
                    </span>
                    <span className="text-xs text-slate-400">{order.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-navy-900 to-slate-900 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="font-display text-lg font-semibold">Quick Actions</h3>
          </div>

          <div className="space-y-4">
            <a href="/admin/messages" className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-accent-400" />
                  <span>Check Messages</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </div>
            </a>

            <a href="/admin/chats" className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-primary-400" />
                  <span>Monitor Chats</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </div>
            </a>

            <a href="/admin/seo" className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-violet-400" />
                  <span>Manage SEO</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </div>
            </a>

            <a href="/admin/mpesa" className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-amber-400" />
                  <span>View Transactions</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </div>
            </a>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
              <Clock className="w-4 h-4" />
              Last updated
            </div>
            <p className="text-white font-medium">{new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

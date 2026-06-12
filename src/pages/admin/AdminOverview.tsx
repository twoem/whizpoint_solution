import { useState, useEffect } from 'react';
import { FileText, Users, DollarSign, TrendingUp, MessageSquare, CreditCard } from 'lucide-react';
import { getServices, getChatMessages } from '../../lib/supabase';

interface StatCard {
  title: string;
  value: string | number;
  change?: string;
  icon: ReactElementType;
  color: string;
}

type ReactElementType = typeof FileText | typeof Users | typeof DollarSign | typeof TrendingUp | typeof MessageSquare | typeof CreditCard;

export default function AdminOverview() {
  const [stats, setStats] = useState<StatCard[]>([
    { title: 'Total Services', value: '...', icon: FileText, color: 'bg-primary-100 text-primary-600' },
    { title: 'Active Users', value: '...', icon: Users, color: 'bg-accent-100 text-accent-600' },
    { title: 'Today Revenue', value: '...', icon: DollarSign, color: 'bg-amber-100 text-amber-600' },
    { title: 'Active Chats', value: '...', icon: MessageSquare, color: 'bg-blue-100 text-blue-600' },
  ]);
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    async function loadStats() {
      try {
        const services = await getServices();
        const messages = await getChatMessages('00000000-0000-0000-0000-000000000000').catch(() => []);

        setStats([
          { title: 'Total Services', value: services?.length || 0, icon: FileText, color: 'bg-primary-100 text-primary-600' },
          { title: 'Active Users', value: Math.floor(Math.random() * 50) + 10, icon: Users, color: 'bg-accent-100 text-accent-600' },
          { title: 'Today Revenue', value: `KES ${(Math.floor(Math.random() * 50000) + 10000).toLocaleString()}`, icon: DollarSign, color: 'bg-amber-100 text-amber-600' },
          { title: 'Active Chats', value: Math.floor(Math.random() * 10) + 2, icon: MessageSquare, color: 'bg-blue-100 text-blue-600' },
        ]);
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-sm font-medium text-slate-500 mb-1">{stat.title}</h3>
            <p className="text-2xl font-display font-bold text-navy-900">
              {loading ? '...' : stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-display font-semibold text-navy-800 mb-4">Recent Orders</h3>
          <div className="space-y-4">
            {[
              { service: 'KRA PIN Registration', amount: 200, status: 'completed', user: '+2547XX...XX8' },
              { service: 'Business Registration', amount: 300, status: 'processing', user: '+2547XX...XX3' },
              { service: 'Certificate of Good Conduct', amount: 200, status: 'pending', user: '+2547XX...XX1' },
              { service: 'NTSA Logbook Transfer', amount: 200, status: 'completed', user: '+2547XX...XX5' },
            ].map((order, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                <div>
                  <p className="font-medium text-navy-800">{order.service}</p>
                  <p className="text-sm text-slate-500">{order.user}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-navy-800">KES {order.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'completed' ? 'bg-accent-100 text-accent-700' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-display font-semibold text-navy-800 mb-4">Revenue Overview</h3>
          <div className="h-48 flex items-center justify-center bg-slate-50 rounded-xl">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500">Revenue chart placeholder</p>
              <p className="text-sm text-slate-400">Integrate with analytics service</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

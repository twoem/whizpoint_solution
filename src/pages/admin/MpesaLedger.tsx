import { useState, useEffect } from 'react';
import { CreditCard, CheckCircle, XCircle, Clock, RefreshCw, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { MpesaTransaction } from '../../types';

export default function MpesaLedger() {
  const [transactions, setTransactions] = useState<MpesaTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'success' | 'failed' | 'pending'>('all');

  useEffect(() => {
    loadTransactions();
    const interval = setInterval(loadTransactions, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadTransactions = async () => {
    try {
      const { data } = await supabase
        .from('mpesa_transactions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      setTransactions(data || []);
    } catch (err) {
      console.error('Failed to load transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === 'all') return true;
    if (filter === 'success') return tx.result_code === 0;
    if (filter === 'failed') return tx.result_code !== null && tx.result_code !== 0;
    if (filter === 'pending') return tx.result_code === null;
    return true;
  });

  const successCount = transactions.filter((tx) => tx.result_code === 0).length;
  const failedCount = transactions.filter((tx) => tx.result_code !== null && tx.result_code !== 0).length;
  const pendingCount = transactions.filter((tx) => tx.result_code === null).length;
  const totalAmount = transactions
    .filter((tx) => tx.result_code === 0)
    .reduce((sum, tx) => sum + (tx.amount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
            <CreditCard className="w-4 h-4" />
            Total Volume
          </div>
          <p className="font-display text-2xl font-bold text-navy-900">
            KES {totalAmount.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <div className="flex items-center gap-2 text-accent-600 text-sm mb-1">
            <CheckCircle className="w-4 h-4" />
            Successful
          </div>
          <p className="font-display text-2xl font-bold text-navy-900">{successCount}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <div className="flex items-center gap-2 text-red-600 text-sm mb-1">
            <XCircle className="w-4 h-4" />
            Failed
          </div>
          <p className="font-display text-2xl font-bold text-navy-900">{failedCount}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <div className="flex items-center gap-2 text-amber-600 text-sm mb-1">
            <Clock className="w-4 h-4" />
            Pending
          </div>
          <p className="font-display text-2xl font-bold text-navy-900">{pendingCount}</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-display font-semibold text-navy-800">Transaction Ledger</h3>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {(['all', 'success', 'failed', 'pending'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filter === f
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button onClick={loadTransactions} className="p-2 hover:bg-slate-100 rounded-lg">
              <RefreshCw className={`w-5 h-5 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="w-6 h-6 text-primary-600 animate-spin mx-auto" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Receipt
                  </th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {new Date(tx.created_at).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-navy-800">
                        KES {tx.amount?.toLocaleString() || '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {tx.phone_number || '-'}
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">
                        {tx.mpesa_receipt_number || '-'}
                      </td>
                      <td className="px-4 py-3">
                        {tx.result_code === null ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs">
                            <Clock className="w-3 h-3" />
                            Pending
                          </span>
                        ) : tx.result_code === 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent-100 text-accent-700 text-xs">
                            <CheckCircle className="w-3 h-3" />
                            Success
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs">
                            <XCircle className="w-3 h-3" />
                            Failed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

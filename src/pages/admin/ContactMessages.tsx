import { useState, useEffect } from 'react';
import { Mail, Search, Clock, CheckCircle, XCircle, Send, Loader2, RefreshCw, MessageCircle, User } from 'lucide-react';
import { supabase, getContactSubmissions, updateContactSubmission } from '../../lib/supabase';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  admin_reply: string | null;
  replied_at: string | null;
  created_at: string;
}

export default function ContactMessages() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [selected, setSelected] = useState<ContactSubmission | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState<'all' | 'new' | 'read' | 'replied' | 'archived'>('all');

  useEffect(() => {
    loadSubmissions();
    const interval = setInterval(loadSubmissions, 60000);
    return () => clearInterval(interval);
  }, [filter]);

  const loadSubmissions = async () => {
    try {
      const data = await getContactSubmissions(filter === 'all' ? undefined : filter);
      setSubmissions(data || []);
    } catch (err) {
      console.error('Failed to load submissions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    await updateContactSubmission(id, { status: 'read' });
    loadSubmissions();
  };

  const handleSendReply = async () => {
    if (!selected || !replyText.trim()) return;
    setSending(true);
    try {
      // Save reply to database
      await updateContactSubmission(selected.id, {
        status: 'replied',
        admin_reply: replyText,
        replied_at: new Date().toISOString(),
      });

      // Send email via edge function
      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: selected.email,
          subject: `Re: Your message to WHIZPOINT SOLUTIONS`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: linear-gradient(135deg, #0ea5e9, #0c4a6e); padding: 30px; border-radius: 12px 12px 0 0;">
                <h2 style="color: white; margin: 0;">WHIZPOINT SOLUTIONS</h2>
              </div>
              <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px;">
                <p style="color: #334155; margin-bottom: 20px;">Dear ${selected.name},</p>
                <p style="color: #334155; margin-bottom: 20px;">Thank you for contacting us. Here's our response:</p>
                <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #0ea5e9; margin-bottom: 20px;">
                  ${replyText.replace(/\n/g, '<br>')}
                </div>
                <p style="color: #64748b; font-size: 14px;">
                  Best regards,<br>
                  WHIZPOINT SOLUTIONS Team<br>
                  ${import.meta.env.VITE_BUSINESS_PHONE || '+254 (0) 119 573 228'}
                </p>
              </div>
            </div>
          `,
          text: `Dear ${selected.name},\n\nThank you for contacting us.\n\n${replyText}\n\nBest regards,\nWHIZPOINT SOLUTIONS Team`,
        }),
      });

      setReplyText('');
      loadSubmissions();
      setSelected(null);
    } catch (err) {
      console.error('Failed to send reply:', err);
    } finally {
      setSending(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-700';
      case 'read': return 'bg-amber-100 text-amber-700';
      case 'replied': return 'bg-accent-100 text-accent-700';
      case 'archived': return 'bg-slate-100 text-slate-500';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Messages List */}
      <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-display font-semibold text-navy-800">Messages</h3>
          <button onClick={loadSubmissions} className="p-2 hover:bg-slate-100 rounded-lg">
            <RefreshCw className={`w-5 h-5 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <div className="p-3 border-b border-slate-200 flex gap-2 flex-wrap">
          {(['all', 'new', 'read', 'replied', 'archived'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === s ? 'bg-primary-100 text-primary-700' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="max-h-[500px] overflow-y-auto">
          {loading ? (
            <div className="p-8 text-center"><Loader2 className="w-6 h-6 text-primary-600 animate-spin mx-auto" /></div>
          ) : submissions.length === 0 ? (
            <div className="p-8 text-center text-slate-500">No messages</div>
          ) : (
            submissions.map((sub) => (
              <button
                key={sub.id}
                onClick={() => { setSelected(sub); handleMarkAsRead(sub.id); }}
                className={`w-full text-left px-4 py-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                  selected?.id === sub.id ? 'bg-primary-50 border-l-4 border-l-primary-500' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-navy-800 truncate">{sub.name}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(sub.status)}`}>{sub.status}</span>
                </div>
                <p className="text-sm text-slate-500 truncate">{sub.email}</p>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{sub.message}</p>
                <div className="flex items-center gap-1 text-xs text-slate-400 mt-2">
                  <Clock className="w-3 h-3" />
                  {new Date(sub.created_at).toLocaleString()}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Message Detail */}
      <div className="lg:col-span-2">
        {selected ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-200 bg-slate-50">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy-800">{selected.name}</h3>
                    <p className="text-sm text-slate-500">{selected.email}</p>
                    {selected.phone && <p className="text-sm text-slate-500">{selected.phone}</p>}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selected.status)}`}>
                  {selected.status}
                </span>
              </div>
            </div>

            {/* Original Message */}
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                <Mail className="w-4 h-4" />
                Original Message
              </div>
              <p className="text-slate-700 whitespace-pre-wrap">{selected.message}</p>
              <p className="text-xs text-slate-400 mt-3">
                Received: {new Date(selected.created_at).toLocaleString()}
              </p>
            </div>

            {/* Admin Reply (if exists) */}
            {selected.admin_reply && (
              <div className="p-6 bg-accent-50 border-b border-slate-200">
                <div className="flex items-center gap-2 text-sm text-accent-700 mb-2">
                  <CheckCircle className="w-4 h-4" />
                  Your Reply
                </div>
                <p className="text-slate-700 whitespace-pre-wrap">{selected.admin_reply}</p>
                <p className="text-xs text-slate-400 mt-3">
                  Sent: {new Date(selected.replied_at!).toLocaleString()}
                </p>
              </div>
            )}

            {/* Reply Form */}
            {selected.status !== 'replied' && (
              <div className="p-6">
                <label className="block text-sm font-medium text-navy-700 mb-2">
                  Write Reply
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your response..."
                  rows={5}
                  className="input resize-none mb-4"
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleSendReply}
                    disabled={sending || !replyText.trim()}
                    className="btn-primary"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Reply
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => updateContactSubmission(selected.id, { status: 'archived' }).then(loadSubmissions)}
                    className="btn-ghost"
                  >
                    Archive
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
            <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-navy-800 mb-2">Select a Message</h3>
            <p className="text-slate-500">Choose a message from the list to view and reply</p>
          </div>
        )}
      </div>
    </div>
  );
}

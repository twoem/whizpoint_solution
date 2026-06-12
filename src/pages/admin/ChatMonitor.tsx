import { useState, useEffect } from 'react';
import { MessageSquare, User, Clock, RefreshCw, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { ChatSession, ChatMessage } from '../../types';

export default function ChatMonitor() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);

  useEffect(() => {
    loadSessions();
    const interval = setInterval(loadSessions, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const loadSessions = async () => {
    try {
      const { data } = await supabase
        .from('chat_sessions')
        .select('*, user:users(*), service:services(*)')
        .order('updated_at', { ascending: false })
        .limit(50);
      setSessions(data || []);
    } catch (err) {
      console.error('Failed to load sessions:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (sessionId: string) => {
    setLoadingMessages(true);
    try {
      const { data } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true });
      setMessages(data || []);
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleSelectSession = (session: ChatSession) => {
    setSelectedSession(session);
    loadMessages(session.id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-accent-100 text-accent-700';
      case 'processing':
        return 'bg-blue-100 text-blue-700';
      case 'awaiting_payment':
        return 'bg-amber-100 text-amber-700';
      case 'abandoned':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sessions List */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-display font-semibold text-navy-800">Live Sessions</h3>
            <button onClick={loadSessions} className="p-2 hover:bg-slate-100 rounded-lg">
              <RefreshCw className={`w-5 h-5 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {loading ? (
              <div className="p-8 text-center">
                <Loader2 className="w-6 h-6 text-primary-600 animate-spin mx-auto" />
              </div>
            ) : sessions.length === 0 ? (
              <div className="p-8 text-center text-slate-500">No active sessions</div>
            ) : (
              sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => handleSelectSession(session)}
                  className={`w-full text-left px-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors ${
                    selectedSession?.id === session.id ? 'bg-primary-50 border-l-4 border-l-primary-500' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-navy-800 text-sm truncate">
                      {session.user?.phone_number || 'Unknown'}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(session.status)}`}>
                      {session.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {session.service?.name || 'General inquiry'}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                    <Clock className="w-3 h-3" />
                    {new Date(session.updated_at).toLocaleTimeString()}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Chat View */}
      <div className="lg:col-span-2">
        {selectedSession ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                <User className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <p className="font-medium text-navy-800">{selectedSession.user?.phone_number}</p>
                <p className="text-xs text-slate-500">
                  {selectedSession.service?.name} - {selectedSession.order_tracking_id}
                </p>
              </div>
              <div className="ml-auto">
                <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(selectedSession.status)}`}>
                  {selectedSession.status}
                </span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {loadingMessages ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="w-6 h-6 text-primary-600 animate-spin" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-slate-500">
                  No messages yet
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-xl ${
                        msg.sender === 'user'
                          ? 'bg-primary-600 text-white rounded-br-none'
                          : msg.sender === 'system'
                          ? 'bg-amber-100 text-amber-800 rounded-bl-none'
                          : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-primary-200' : 'text-slate-400'}`}>
                        {new Date(msg.created_at).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Admin Note */}
            <div className="p-3 bg-slate-100 text-xs text-slate-500 text-center">
              Admin view - Messages cannot be sent from this panel
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-navy-800 mb-2">
              Select a Session
            </h3>
            <p className="text-slate-500">
              Choose a chat session from the list to view the conversation
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

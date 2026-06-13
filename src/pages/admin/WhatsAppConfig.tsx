import React, { useState, useEffect } from 'react';
import { Phone, Save, MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function WhatsAppConfig() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Load existing config
    const loadConfig = async () => {
      try {
        // Just checking localStorage for this demo/setup
        const savedPhone = localStorage.getItem('whatsapp_number') || '';
        const savedKey = localStorage.getItem('whatsapp_api_key') || '';

        setPhoneNumber(savedPhone);
        setApiKey(savedKey);
      } catch (err) {
        console.error('Error loading config:', err);
      }
    };

    loadConfig();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('saving');
    setErrorMessage('');

    try {
      // For this app, we'll store in localStorage since it's a frontend MVP,
      // but ideally this would go to a Supabase settings table.
      localStorage.setItem('whatsapp_number', phoneNumber);
      localStorage.setItem('whatsapp_api_key', apiKey);

      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err: any) {
      console.error('Error saving config:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Failed to save configuration');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900 font-display">WhatsApp Integration</h1>
          <p className="text-slate-500 mt-1">Configure WhatsApp settings for OTPs and notifications</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-2xl">
        <form onSubmit={handleSave} className="space-y-6">
          {status === 'success' && (
            <div className="p-4 rounded-xl bg-green-50 text-green-700 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <p className="font-medium">Configuration saved successfully</p>
            </div>
          )}

          {status === 'error' && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="font-medium">{errorMessage}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Business WhatsApp Number
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. +254712345678"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                  required
                />
              </div>
              <p className="text-sm text-slate-500 mt-2">
                This number will be used as the sender for OTPs and notifications.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                WhatsApp API Key (Optional for Webhook setup)
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter API Key from WhatsApp Business Platform"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                />
              </div>
              <p className="text-sm text-slate-500 mt-2">
                Required if using Facebook/WhatsApp Cloud API.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={status === 'saving'}
              className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5" />
              {status === 'saving' ? 'Saving...' : 'Save Configuration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2, MessageCircle } from 'lucide-react';
import { CONFIG } from '../config/constants';
import { supabase } from '../lib/supabase';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Save to database
      const { error: dbError } = await supabase
        .from('contact_submissions')
        .insert({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          message: formData.message,
        });

      if (dbError) throw dbError;

      // Send email notification to admin via edge function
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: import.meta.env.VITE_CONTACT_EMAIL || 'josphat@whizpoint.app',
            subject: `New Contact Form Submission from ${formData.name}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #0c4a6e;">New Contact Form Submission</h2>
                <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 20px 0;">
                  <p><strong>Name:</strong> ${formData.name}</p>
                  <p><strong>Email:</strong> <a href="mailto:${formData.email}">${formData.email}</a></p>
                  ${formData.phone ? `<p><strong>Phone:</strong> ${formData.phone}</p>` : ''}
                  <p><strong>Message:</strong></p>
                  <p style="white-space: pre-wrap; background: white; padding: 15px; border-radius: 8px;">${formData.message}</p>
                </div>
                <p style="color: #64748b; font-size: 14px;">
                  Reply directly to this email or visit the admin dashboard to respond.
                </p>
              </div>
            `,
            text: `New contact form submission:\n\nName: ${formData.name}\nEmail: ${formData.email}\n${formData.phone ? `Phone: ${formData.phone}\n` : ''}\nMessage:\n${formData.message}`,
          }),
        }
      );

      if (!response.ok) {
        console.warn('Email notification failed, but submission saved');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Contact form error:', err);
      setError('Failed to send message. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section bg-slate-50">
      <div className="container-app">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            Have questions? We're here to help. Reach out via the form below or contact us directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            <a
              href={`tel:${CONFIG.BUSINESS_PHONE.replace(/\s/g, '')}`}
              className="block bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-primary-200 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Call Us</p>
                  <p className="font-display font-semibold text-navy-800">{CONFIG.BUSINESS_PHONE}</p>
                </div>
              </div>
            </a>

            <a
              href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-green-200 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">WhatsApp</p>
                  <p className="font-display font-semibold text-navy-800">Chat Instantly</p>
                </div>
              </div>
            </a>

            <a
              href={`mailto:${CONFIG.BUSINESS_EMAIL}`}
              className="block bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-accent-200 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Email</p>
                  <p className="font-display font-semibold text-navy-800">{CONFIG.BUSINESS_EMAIL}</p>
                </div>
              </div>
            </a>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Location</p>
                  <p className="font-display font-semibold text-navy-800">{CONFIG.BUSINESS_LOCATION}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-300 mb-1">Working Hours</p>
                  <p className="font-display font-semibold">Mon - Sat: 8AM - 8PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              {submitted ? (
                <div className="p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-100 to-accent-200 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-accent-600" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-navy-800 mb-3">
                    Message Sent!
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-8">
                  <h2 className="font-display text-xl font-bold text-navy-800 mb-6">
                    Send Us a Message
                  </h2>

                  {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                      {error}
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="input"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="input"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label htmlFor="phone" className="block text-sm font-medium text-navy-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input"
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="input resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-4 text-lg"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

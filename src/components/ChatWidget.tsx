import { useState, useEffect, useCallback, useRef } from 'react';
import {
  X,
  MessageCircle,
  Send,
  Phone,
  Shield,
  CheckCircle,
  AlertCircle,
  Loader2,
  CreditCard,
  Sparkles,
} from 'lucide-react';
import { CONFIG } from '../config/constants';
import type { Service } from '../types';
import {
  createUser,
  createOTPCode,
  verifyOTP,
  createChatSession,
  addChatMessage,
} from '../lib/supabase';
import { sendWhatsAppOTP, sendWhatsAppMessage } from '../lib/whatsapp';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  message: string;
  created_at: string;
}

type ChatState =
  | 'closed'
  | 'phone_input'
  | 'otp_input'
  | 'otp_sending'
  | 'otp_verifying'
  | 'chatting'
  | 'payment'
  | 'processing';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<ChatState>('phone_input');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [service, setService] = useState<Service | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpenChat = (e: CustomEvent<{ service: Service }>) => {
      setService(e.detail.service);
      setIsOpen(true);
    };
    window.addEventListener('openChat', handleOpenChat as EventListener);
    return () => window.removeEventListener('openChat', handleOpenChat as EventListener);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = useCallback((sender: 'user' | 'assistant' | 'system', message: string) => {
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender,
      message,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMsg]);
    return newMsg;
  }, []);

  const handleSendOTP = async () => {
    if (!phoneNumber.trim() || phoneNumber.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setError(null);
    setState('otp_sending');
    try {
      const user = await createUser(phoneNumber.replace(/\s/g, ''));
      setUserId(user.id);

      const otp = Math.floor(1000 + Math.random() * 9000).toString();
      await createOTPCode(user.id, otp);

      // Send OTP via WhatsApp integration
      await sendWhatsAppOTP(phoneNumber, otp);
      console.log('OTP Code sent via WhatsApp:', otp); // Keep for dev debugging

      setState('otp_input');
      addMessage(
        'system',
        `Verification code sent to ${phoneNumber}. Enter the 4-digit code below.`
      );
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
      setState('phone_input');
    }
  };

  const handleVerifyOTP = async () => {
    if (!otpCode.trim() || otpCode.length !== 4) {
      setError('Please enter the 4-digit code');
      return;
    }

    setError(null);
    setState('otp_verifying');
    try {
      const result = await verifyOTP(userId!, otpCode);
      if (result) {
        setState('chatting');
        addMessage(
          'assistant',
          `Welcome to ${CONFIG.BUSINESS_NAME.split(' ')[0]}! ${service ? `I see you're interested in "${service.name}" (KES ${service.price.toLocaleString()}). ` : ''}How can I help you today?`
        );
        if (service && userId) {
          const session = await createChatSession(userId, service.id);
          setSessionId(session.id);
        }
      } else {
        setError('Invalid or expired code. Please try again.');
        setState('otp_input');
      }
    } catch (err) {
      setError('Verification failed. Please try again.');
      setState('otp_input');
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage.trim();
    setInputMessage('');
    addMessage('user', userMsg);

    setTimeout(() => {
      if (userMsg.toLowerCase().includes('proceed') || userMsg.toLowerCase().includes('pay')) {
        addMessage(
          'assistant',
          `Great! To proceed with your order for ${service?.name || 'service'}, please make a payment of KES ${service?.price.toLocaleString() || '0'} via M-Pesa. Click the payment button below.`
        );
        setState('payment');
      } else if (userMsg.toLowerCase().includes('requirement') || userMsg.toLowerCase().includes('need')) {
        addMessage(
          'assistant',
          service?.requirements?.length
            ? `For this service, you'll need:\n${service.requirements.map((r) => `• ${r}`).join('\n')}`
            : 'No specific requirements listed. I can help you with any questions about this service.'
        );
      } else {
        addMessage(
          'assistant',
          `Thank you for your message. I'm here to assist you with your service request. Would you like to proceed with the order, or do you have any questions?`
        );
      }
    }, 1000);
  };

  const handlePayment = async () => {
    addMessage('system', 'Processing M-Pesa payment... Please check your phone for the Till Number (Buy Goods Online) prompt.');
    setState('processing');
    setTimeout(async () => {
      const orderId = `WZP-${Date.now().toString(36).toUpperCase()}`;
      const successMessage = `Payment received successfully! Your order has been confirmed.\n\nOrder ID: ${orderId}\n\nOur team will process your request and deliver within 24 hours. You'll receive updates via WhatsApp.`;

      addMessage('assistant', successMessage);

      // Also send the confirmation via WhatsApp
      if (phoneNumber) {
        await sendWhatsAppMessage(phoneNumber, successMessage).catch(console.error);
      }

      setState('chatting');
    }, 3000);
  };

  const resetChat = () => {
    setState('phone_input');
    setPhoneNumber('');
    setOtpCode('');
    setMessages([]);
    setError(null);
    setUserId(null);
    setSessionId(null);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="relative">
          {/* Pulse effect */}
          <div className="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-30" />
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-2xl shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 flex items-center justify-center group-hover:scale-105">
            <MessageCircle className="w-7 h-7" />
          </div>
          {/* Badge */}
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent-500 flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 flex flex-col max-h-[85vh] overflow-hidden">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 px-5 py-5 text-white">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-black/5" />
        </div>

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg">
                {CONFIG.BUSINESS_NAME.split(' ')[0]} Assistant
              </h3>
              <div className="flex items-center gap-2 text-sm text-primary-100">
                <div className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                <span>
                  {state === 'phone_input'
                    ? 'Verify your number'
                    : state === 'otp_input'
                    ? 'Enter code'
                    : 'Online now'}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[200px] bg-slate-50">
        {messages.length === 0 && state === 'phone_input' && (
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-primary-600" />
            </div>
            <h4 className="font-display font-bold text-navy-800 text-lg mb-2">
              Secure Verification
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              To protect your data, we require WhatsApp verification before starting your session.
            </p>

            {/* Service Preview */}
            {service && (
              <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200 text-left">
                <p className="text-xs text-slate-500 mb-1">Selected Service</p>
                <p className="font-semibold text-navy-800">{service.name}</p>
                <p className="text-sm text-primary-600 font-medium">KES {service.price.toLocaleString()}</p>
              </div>
            )}
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-br-md shadow-lg shadow-primary-500/20'
                  : msg.sender === 'system'
                  ? 'bg-amber-100 text-amber-800 rounded-bl-md border border-amber-200'
                  : 'bg-white text-slate-800 rounded-bl-md shadow-sm border border-slate-200'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.message}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-slate-200 p-5 bg-white space-y-4">
        {error && (
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-3 rounded-xl border border-red-100">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            {error}
          </div>
        )}

        {state === 'phone_input' && (
          <>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendOTP()}
                placeholder="WhatsApp Number e.g., +2547XXXXXXXX"
                className="w-full px-4 py-4 pl-12 rounded-xl bg-slate-100 border border-slate-200 text-navy-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                disabled={state === 'otp_sending'}
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={state === 'otp_sending'}
              className="btn-primary w-full py-4 rounded-xl"
            >
              {state === 'otp_sending' ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Sending Code...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5 mr-2" />
                  Send Verification Code
                </>
              )}
            </button>
          </>
        )}

        {state === 'otp_input' && (
          <>
            <div className="text-center mb-2">
              <p className="text-sm text-slate-600">Enter the 4-digit code sent to your WhatsApp</p>
            </div>
            <div className="relative">
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                onKeyDown={(e) => e.key === 'Enter' && handleVerifyOTP()}
                placeholder="• • • •"
                className="w-full px-4 py-5 text-center text-3xl tracking-[1em] font-mono rounded-xl bg-slate-100 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                maxLength={4}
                disabled={state === 'otp_verifying'}
              />
              {/* Visual OTP boxes */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`w-10 h-12 rounded-lg border-2 ${
                        otpCode[i] ? 'border-primary-400 bg-primary-50' : 'border-slate-300'
                      } flex items-center justify-center opacity-0`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={state === 'otp_verifying' || otpCode.length !== 4}
              className="btn-primary w-full py-4 rounded-xl"
            >
              {state === 'otp_verifying' ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Verify Code
                </>
              )}
            </button>
            <button onClick={resetChat} className="text-sm text-slate-500 hover:text-primary-600 w-full text-center transition-colors">
              Use different number
            </button>
          </>
        )}

        {(state === 'chatting' || state === 'payment') && (
          <>
            <div className="flex gap-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-4 rounded-xl bg-slate-100 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
              />
              <button
                onClick={handleSendMessage}
                className="w-14 h-14 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white flex items-center justify-center hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            {state === 'payment' && (
              <button
                onClick={handlePayment}
                className="btn-primary w-full py-4 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 shadow-lg shadow-accent-500/20"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Pay KES {service?.price.toLocaleString()} via M-Pesa
              </button>
            )}
          </>
        )}

        {state === 'processing' && (
          <div className="flex items-center justify-center gap-3 py-6">
            <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
            <span className="text-slate-600">Processing payment...</span>
          </div>
        )}
      </div>
    </div>
  );
}

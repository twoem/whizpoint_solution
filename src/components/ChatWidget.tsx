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
} from 'lucide-react';
import { CONFIG } from '../config/constants';
import type { Service } from '../types';
import {
  createUser,
  createOTPCode,
  verifyOTP,
  createChatSession,
  getChatMessages,
  addChatMessage,
  getChatSession,
} from '../lib/supabase';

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

const SYSTEM_PROMPT = `You are a friendly assistant for ${CONFIG.BUSINESS_NAME}, a Kenyan digital services company.
Your role is to help clients with their service requests professionally.
Always respond in English. If you detect Kiswahili, politely ask them to communicate in English.
Keep responses concise and helpful.`;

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

  const addMessage = useCallback(
    (sender: 'user' | 'assistant' | 'system', message: string) => {
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        sender,
        message,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, newMsg]);
      return newMsg;
    },
    []
  );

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

      // In production, this would send via WhatsApp
      console.log('OTP Code:', otp);

      setState('otp_input');
      addMessage(
        'system',
        `A verification code has been sent to your WhatsApp number ${phoneNumber}. Please enter the 4-digit code below.`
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
          `Welcome to ${CONFIG.BUSINESS_NAME}! ${service ? `I see you're interested in "${service.name}" (KES ${service.price.toLocaleString()}). ` : ''}How can I help you today?`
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

    // Simulate AI response (in production, this would call OpenAI API)
    setTimeout(() => {
      if (userMsg.toLowerCase().includes('proceed') || userMsg.toLowerCase().includes('pay')) {
        addMessage(
          'assistant',
          `Great! To proceed with your order for ${service?.name || 'service'}, please make a payment of KES ${service?.price.toLocaleString() || '0'} via M-Pesa. You will receive an STK push on your phone shortly.`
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
    addMessage('system', 'Processing M-Pesa payment... Please check your phone for the STK push.');
    setState('processing');
    setTimeout(() => {
      addMessage(
        'assistant',
        `Payment received successfully! Your order has been confirmed. Order ID: WZP-${Date.now().toString(36).toUpperCase()}\n\nOur team will process your request and deliver within 24 hours. You will receive updates via WhatsApp.`
      );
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
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-all duration-300 flex items-center justify-center z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col max-h-[80vh]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-gradient-to-r from-primary-600 to-navy-700 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white">
              {CONFIG.BUSINESS_NAME.split(' ')[0]} Assistant
            </h3>
            <p className="text-xs text-primary-200">
              {state === 'phone_input'
                ? 'Verify your number'
                : state === 'otp_input'
                ? 'Enter verification code'
                : 'Online'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]">
        {messages.length === 0 && state === 'phone_input' && (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <h4 className="font-display font-semibold text-navy-800 mb-2">
              Secure Verification
            </h4>
            <p className="text-sm text-slate-600">
              To protect your data, we require WhatsApp verification before starting your
              session.
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-primary-600 text-white rounded-br-md'
                  : 'bg-slate-100 text-slate-800 rounded-bl-md'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-slate-200 p-4 space-y-3">
        {error && (
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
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
                className="input pl-12"
                disabled={state === 'otp_sending'}
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={state === 'otp_sending'}
              className="btn-primary w-full"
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
            <div className="relative">
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                onKeyDown={(e) => e.key === 'Enter' && handleVerifyOTP()}
                placeholder="Enter 4-digit code"
                className="input text-center text-2xl tracking-widest"
                maxLength={4}
                disabled={state === 'otp_verifying'}
              />
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={state === 'otp_verifying' || otpCode.length !== 4}
              className="btn-primary w-full"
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
            <button onClick={resetChat} className="btn-ghost w-full text-sm">
              Use different number
            </button>
          </>
        )}

        {(state === 'chatting' || state === 'payment') && (
          <>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="input flex-1"
              />
              <button onClick={handleSendMessage} className="btn-primary px-4">
                <Send className="w-5 h-5" />
              </button>
            </div>

            {state === 'payment' && (
              <button onClick={handlePayment} className="btn-primary w-full bg-accent-600 hover:bg-accent-700">
                <CreditCard className="w-5 h-5 mr-2" />
                Pay KES {service?.price.toLocaleString()} via M-Pesa
              </button>
            )}
          </>
        )}

        {state === 'processing' && (
          <div className="flex items-center justify-center gap-3 py-4">
            <Loader2 className="w-5 h-5 animate-spin text-primary-600" />
            <span className="text-sm text-slate-600">Processing payment...</span>
          </div>
        )}
      </div>
    </div>
  );
}

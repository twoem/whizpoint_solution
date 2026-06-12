import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, Shield, FileText, AlertCircle } from 'lucide-react';
import { getServiceBySlug, getSEOMetadata } from '../lib/supabase';
import { CONFIG } from '../config/constants';
import type { Service, SEOMetadata } from '../types';
import ChatWidget from '../components/ChatWidget';

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [seo, setSeo] = useState<SEOMetadata | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadService() {
      if (!slug) return;
      try {
        setLoading(true);
        const data = await getServiceBySlug(slug);
        setService(data);
        try {
          const seoData = await getSEOMetadata(data.id);
          setSeo(seoData);
        } catch {
          // No SEO metadata
        }
      } catch (err) {
        setError('Service not found');
        console.error('Failed to load service:', err);
      } finally {
        setLoading(false);
      }
    }
    loadService();
  }, [slug]);

  useEffect(() => {
    if (service) {
      const title = seo?.meta_title || `${service.name} | ${CONFIG.BUSINESS_NAME}`;
      const description =
        seo?.meta_description ||
        service.description ||
        `Professional ${service.name} services in Kenya. Fast, secure, and reliable.`;
      document.title = title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);
      else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = description;
        document.head.appendChild(meta);
      }
    }
  }, [service, seo]);

  if (loading) {
    return (
      <div className="section">
        <div className="container-app">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-slate-200 rounded w-1/4" />
            <div className="h-48 bg-slate-200 rounded-2xl" />
            <div className="h-32 bg-slate-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="section">
        <div className="container-app text-center">
          <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-display font-bold text-navy-800 mb-2">
            Service Not Found
          </h1>
          <p className="text-slate-600 mb-6">
            The service you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/" className="btn-primary">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const h1Text = seo?.h1_override || service.name;

  return (
    <div className="section">
      <div className="container-app">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-primary-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/category/${service.category?.slug}`}
            className="hover:text-primary-600 transition-colors"
          >
            {service.category?.name}
          </Link>
          <span>/</span>
          <span className="text-navy-700">{service.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card p-8 md:p-10">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {service.category?.name}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-display font-bold text-navy-900">
                    KES {service.price.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-500">Starting from</p>
                </div>
              </div>

              <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                {h1Text}
              </h1>

              <div className="prose prose-slate max-w-none mb-8">
                <p className="text-lg text-slate-600 leading-relaxed">
                  {service.description ||
                    `Professional ${service.name} services delivered with speed and security. Our experienced team handles all the paperwork and processes, ensuring accurate and timely completion of your request.`}
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 mb-8">
                <h2 className="font-display text-lg font-semibold text-navy-800 mb-4">
                  What You'll Need
                </h2>
                {service.requirements && service.requirements.length > 0 ? (
                  <ul className="space-y-3">
                    {service.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500">
                    No specific requirements. Contact us for more details.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-primary-50 rounded-xl">
                  <Clock className="w-6 h-6 text-primary-600" />
                  <div>
                    <p className="text-sm font-medium text-navy-800">Quick Processing</p>
                    <p className="text-xs text-slate-500">Same day delivery</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-accent-50 rounded-xl">
                  <Shield className="w-6 h-6 text-accent-600" />
                  <div>
                    <p className="text-sm font-medium text-navy-800">100% Secure</p>
                    <p className="text-xs text-slate-500">Data protected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-primary-50 rounded-xl">
                  <FileText className="w-6 h-6 text-primary-600" />
                  <div>
                    <p className="text-sm font-medium text-navy-800">Digital Delivery</p>
                    <p className="text-xs text-slate-500">Soft copy via email</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card-elevated p-6 sticky top-24">
              <h3 className="font-display text-lg font-semibold text-navy-800 mb-4">
                Get This Service Now
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Click below to start your order. Our virtual assistant will guide you
                through the process step by step.
              </p>
              <button
                onClick={() => {
                  // Open chat widget with service pre-selected
                  const event = new CustomEvent('openChat', {
                    detail: { service },
                  });
                  window.dispatchEvent(event);
                }}
                className="btn-primary w-full"
              >
                Start Order - KES {service.price.toLocaleString()}
              </button>
              <p className="text-xs text-slate-500 text-center mt-4">
                Secure payment via M-Pesa
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

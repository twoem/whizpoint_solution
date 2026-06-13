import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Shield,
  FileText,
  AlertCircle,
  Share2,
  Phone,
  MessageCircle,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { getServiceBySlug, getSEOMetadata, getServices } from '../lib/supabase';
import { CONFIG } from '../config/constants';
import type { Service, SEOMetadata } from '../types';
import { categoryIconMap } from '../components/ServiceIcons';

const categoryImages: Record<string, { gradient: string; accent: string }> = {
  'tax-kra-services': {
    gradient: 'from-emerald-600 to-teal-700',
    accent: 'bg-emerald-100 text-emerald-600',
  },
  'ecitizen-ntsa-services': {
    gradient: 'from-blue-600 to-indigo-700',
    accent: 'bg-blue-100 text-blue-600',
  },
  'business-legal-compliance': {
    gradient: 'from-violet-600 to-purple-700',
    accent: 'bg-violet-100 text-violet-600',
  },
  'software-web-development': {
    gradient: 'from-amber-500 to-orange-600',
    accent: 'bg-amber-100 text-amber-600',
  },
  'academic-project-services': {
    gradient: 'from-rose-500 to-pink-600',
    accent: 'bg-rose-100 text-rose-600',
  },
  'land-housing-immigration': {
    gradient: 'from-cyan-600 to-sky-700',
    accent: 'bg-cyan-100 text-cyan-600',
  },
  'education-financial-portals': {
    gradient: 'from-slate-600 to-zinc-700',
    accent: 'bg-slate-100 text-slate-600',
  },
  'utility-everyday-services': {
    gradient: 'from-yellow-500 to-amber-600',
    accent: 'bg-yellow-100 text-yellow-600',
  },
};

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [seo, setSeo] = useState<SEOMetadata | null>(null);
  const [relatedServices, setRelatedServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  useEffect(() => {
    async function loadService() {
      if (!slug) return;
      try {
        setLoading(true);
        setError(null);

        const data = await getServiceBySlug(slug);

        if (!data) {
          setError('Service not found');
          return;
        }

        setService(data);

        // Load related services from same category
        try {
          const allServices = await getServices();
          setRelatedServices(
            allServices?.filter((s) => s.category_id === data.category_id && s.id !== data.id).slice(0, 4) || []
          );
        } catch (e) {
          console.error('Failed to load related services:', e);
        }

        // Load SEO metadata
        let seoData: SEOMetadata | null = null;
        try {
          seoData = await getSEOMetadata(data.id);
          if (seoData) setSeo(seoData);
        } catch (e) {
          console.log('No SEO metadata for this service');
        }

        // Dynamically update OG metadata
        updateOGMetadata(data, seoData);
      } catch (err) {
        console.error('Failed to load service:', err);
        setError('Service not found. The service may have been removed.');
      } finally {
        setLoading(false);
      }
    }
    loadService();
  }, [slug]);

  const updateOGMetadata = (service: Service, seo: SEOMetadata | null) => {
    const title = seo?.meta_title || `${service.name} | ${CONFIG.BUSINESS_NAME}`;
    const description =
      seo?.meta_description ||
      `Professional ${service.name} services in Kenya. KES ${service.price}. Fast, secure, and reliable.`;

    document.title = title;

    // Update or create meta tags
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        if (isProperty) meta.setAttribute('property', name);
        else meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);
    updateMeta('og:type', 'website', true);
    updateMeta('og:url', window.location.href, true);
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
  };

  const handleShare = async () => {
    const shareData = {
      title: service?.name || '',
      text: `${service?.name} - KES ${service?.price.toLocaleString()}. ${service?.description || 'Professional service at Whizpoint Solutions'}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setShowShareMenu(true);
        }
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = `Check out this service: ${service?.name} - KES ${service?.price.toLocaleString()}%0A%0A${service?.description || ''}%0A%0A${encodeURIComponent(window.location.href)}%3Fref%3Dwhatsapp_share`;
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent(`${service?.name} - Whizpoint Solutions`);
    const body = encodeURIComponent(
      `Hi,\n\nI found this service that might interest you:\n\n${service?.name}\nPrice: KES ${service?.price.toLocaleString()}\n\n${service?.description || ''}\n\nGet it here: ${window.location.href}?ref=email_share\n\nBest regards`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="container-app">
          <div className="animate-pulse space-y-8">
            <div className="h-64 bg-slate-200 rounded-3xl" />
            <div className="h-8 bg-slate-200 rounded w-1/4" />
            <div className="h-48 bg-slate-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen bg-slate-50 py-20">
        <div className="container-app text-center">
          <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-slate-400" />
          </div>
          <h1 className="text-2xl font-display font-bold text-navy-800 mb-3">
            Service Not Found
          </h1>
          <p className="text-slate-600 mb-8">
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
  const styleConfig = categoryImages[service.category?.slug || ''] || categoryImages['tax-kra-services'];
  const IconComponent = categoryIconMap[service.category?.slug || ''];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className={`relative bg-gradient-to-br ${styleConfig.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-3xl" />

        <div className="container-app relative py-12 md:py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-8">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link
              to={`/category/${service.category?.slug}`}
              className="hover:text-white transition-colors"
            >
              {service.category?.name}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{service.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
                  {IconComponent ? <IconComponent className="w-4 h-4" /> : null}
                  {service.category?.name}
                </div>
              </div>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                {h1Text}
              </h1>

              <p className="text-lg text-white/90 mb-6 max-w-xl">
                {seo?.meta_description || service.description ||
                  `Professional ${service.name} services delivered with speed and security.`}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="px-5 py-3 rounded-xl bg-white text-navy-900">
                  <p className="text-sm text-slate-500">Starting from</p>
                  <p className="text-3xl font-display font-bold">
                    KES {service.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-white/80">
                  <Clock className="w-5 h-5" />
                  <span>Same day delivery</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    const event = new CustomEvent('openChat', { detail: { service } });
                    window.dispatchEvent(event);
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-semibold hover:bg-slate-100 transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Get This Service Now
                </button>

                <a
                  href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I'm interested in: ${service.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Service Icon/Image */}
            <div className="hidden lg:flex justify-center">
              <div className="w-64 h-64 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                {IconComponent ? (
                  <IconComponent className="w-32 h-32 text-white" />
                ) : (
                  <FileText className="w-32 h-32 text-white" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-app py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Requirements Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-display text-xl font-bold text-navy-900 mb-6">
                What You'll Need
              </h2>
              {service.requirements && service.requirements.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50">
                      <div className="w-8 h-8 rounded-lg bg-accent-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-accent-600" />
                      </div>
                      <span className="text-slate-700">{req}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">No specific requirements. Contact us for more details.</p>
              )}
            </div>

            {/* Service Details */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-display text-xl font-bold text-navy-900 mb-6">
                Service Details
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  {seo?.meta_description || service.description ||
                    `Our professional ${service.name} service ensures accurate and timely completion of your request. Our experienced team handles all aspects of ${service.name.toLowerCase()}, giving you peace of mind and saving you valuable time.`}
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  We understand the importance of getting government documentation right the first time. That's why we offer comprehensive support throughout the entire process, from initial consultation to final delivery.
                </p>
              </div>

              {/* Process Steps */}
              <div className="mt-8">
                <h3 className="font-display text-lg font-bold text-navy-900 mb-4">
                  How It Works
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { step: 1, title: 'Place Order', desc: 'Click "Get This Service" and provide required details' },
                    { step: 2, title: 'Make Payment', desc: 'Secure M-Pesa Buy Goods Online payment' },
                    { step: 3, title: 'Receive Document', desc: 'Digital delivery via WhatsApp/Email within 24hrs' },
                  ].map((item) => (
                    <div key={item.step} className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold mb-2">
                        {item.step}
                      </div>
                      <h4 className="font-semibold text-navy-800 mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Share Section */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold text-navy-900">
                  Share This Service
                </h2>
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors font-medium"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>

              {showShareMenu && (
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleWhatsAppShare}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </button>
                  <button
                    onClick={handleEmailShare}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Email
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    {copied ? <Check className="w-5 h-5 text-accent-600" /> : <Copy className="w-5 h-5" />}
                    {copied ? 'Copied!' : 'Copy Link'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <div className="text-center mb-6">
                <p className="text-sm text-slate-500 mb-1">Price</p>
                <p className="text-4xl font-display font-bold text-navy-900">
                  KES {service.price.toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => {
                  const event = new CustomEvent('openChat', { detail: { service } });
                  window.dispatchEvent(event);
                }}
                className="btn-primary w-full mb-3"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Order Now
              </button>

              <a
                href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I need help with: ${service.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full text-primary-600"
              >
                <Phone className="w-5 h-5 mr-2" />
                Ask a Question
              </a>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock className="w-5 h-5 text-primary-500" />
                  <span>Estimated delivery: Same day</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Shield className="w-5 h-5 text-accent-500" />
                  <span>100% secure & confidential</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <FileText className="w-5 h-5 text-amber-500" />
                  <span>Digital softcopy delivery</span>
                </div>
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-navy-900 mb-4">
                  Related Services
                </h3>
                <div className="space-y-3">
                  {relatedServices.map((related) => {
                    const relatedStyle = categoryImages[related.category?.slug || ''];
                    return (
                      <Link
                        key={related.id}
                        to={`/services/${related.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${relatedStyle?.gradient || 'from-slate-600 to-slate-700'} flex items-center justify-center`}>
                          {(() => {
                            const RelatedIcon = categoryIconMap[related.category?.slug || ''];
                            return RelatedIcon ? (
                              <RelatedIcon className="w-5 h-5 text-white" />
                            ) : (
                              <FileText className="w-5 h-5 text-white" />
                            );
                          })()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-navy-800 truncate">{related.name}</p>
                          <p className="text-sm text-slate-500">KES {related.price.toLocaleString()}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-6 w-12 h-12 rounded-full bg-white shadow-lg border border-slate-200 flex items-center justify-center text-navy-600 hover:bg-slate-50 transition-colors z-40"
      >
        <ArrowLeft className="w-5 h-5 rotate-90" />
      </button>
    </div>
  );
}

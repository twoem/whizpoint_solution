import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  CheckCircle,
  Clock,
  Headphones,
  Sparkles,
  Phone,
  Star,
  Users,
  Zap,
  Shield,
  CreditCard,
  ChevronRight,
  Play,
} from 'lucide-react';
import { CONFIG } from '../config/constants';
import { getCategories, getServices, searchServices } from '../lib/supabase';
import type { Category, Service } from '../types';
import {
  KRAXIcon,
  ECitizenIcon,
  BusinessIcon,
  SoftwareIcon,
  AcademicIcon,
  LandIcon,
  PortalIcon,
  UtilityIcon,
  categoryIconMap,
} from '../components/ServiceIcons';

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

export default function HomePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Service[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [catsData, svcsData] = await Promise.all([getCategories(), getServices()]);
        setCategories(catsData || []);
        setServices(svcsData || []);
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    setIsSearching(true);
    setShowResults(true);
    try {
      const results = await searchServices(query);
      setSearchResults(results || []);
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const filteredServices = selectedCategory
    ? services.filter((s) => s.category?.slug === selectedCategory)
    : services;

  const popularServices = services.slice(0, 8);

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-navy-900 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container-app relative py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6 backdrop-blur-sm">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>Trusted by 10,000+ Kenyans</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Your Digital Gateway to{' '}
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-cyan-400 to-accent-400">
                    Government Services
                  </span>
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl">
                Fast, secure, and reliable cyber services. KRA tax filing, eCitizen, NTSA, business registration, and 50+ digital services.
              </p>

              {/* Search Box */}
              <div className="relative max-w-xl">
                <div className="relative group">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 group-focus-within:text-primary-400 transition-colors" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
                    placeholder="What service do you need? e.g., File Nil Return..."
                    className="w-full px-6 py-5 pl-14 text-lg rounded-2xl bg-white/10 backdrop-blur-xl text-white placeholder:text-slate-400 border border-white/20 shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/30 focus:border-primary-500/50 transition-all"
                  />
                  <button
                    onClick={() => searchQuery && searchResults[0] && navigate(`/services/${searchResults[0].slug}`)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/25"
                  >
                    Search
                  </button>
                </div>

                {/* Search Results */}
                {showResults && (
                  <div className="absolute inset-x-0 top-full mt-3 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                    {isSearching ? (
                      <div className="p-8 text-center text-slate-500">
                        <div className="animate-spin w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full mx-auto mb-2" />
                        Searching services...
                      </div>
                    ) : searchResults.length > 0 ? (
                      <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
                        {searchResults.slice(0, 8).map((service) => (
                          <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors"
                            onClick={() => {
                              setShowResults(false);
                              setSearchQuery('');
                            }}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${categoryImages[service.category?.slug || '']?.accent || 'bg-slate-100 text-slate-600'}`}>
                                {(() => {
                                  const IconComponent = categoryIconMap[service.category?.slug || ''];
                                  return IconComponent ? <IconComponent className="w-6 h-6" /> : <Zap className="w-6 h-6" />;
                                })()}
                              </div>
                              <div>
                                <p className="font-medium text-navy-800">{service.name}</p>
                                <p className="text-sm text-slate-500">{service.category?.name}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="font-bold text-lg text-primary-600">
                                KES {service.price.toLocaleString()}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : searchQuery.length >= 2 ? (
                      <div className="p-8 text-center text-slate-500">
                        No services found for "{searchQuery}"
                      </div>
                    ) : null}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-3 mt-8">
                <span className="text-sm text-slate-400">Popular:</span>
                {['KRA PIN', 'Nil Returns', 'Good Conduct', 'DL Renewal'].map((term) => (
                  <button
                    key={term}
                    onClick={() => handleSearch(term.toLowerCase())}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side - Feature Cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="col-span-2 bg-gradient-to-br from-primary-500/20 to-primary-600/20 backdrop-blur-xl rounded-2xl p-6 border border-primary-500/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">100% Secure</h3>
                    <p className="text-sm text-slate-400">End-to-end encryption</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm">Your data is protected with bank-level security and strict confidentiality protocols.</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center mb-3">
                  <Clock className="w-6 h-6 text-accent-400" />
                </div>
                <h4 className="font-display font-semibold text-white mb-1">Fast Delivery</h4>
                <p className="text-sm text-slate-400">Most services within 24hrs</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-3">
                  <CreditCard className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="font-display font-semibold text-white mb-1">M-Pesa Ready</h4>
                <p className="text-sm text-slate-400">Instant Buy Goods Online payment</p>
              </div>

              <div className="col-span-2 bg-gradient-to-r from-accent-500/20 to-accent-600/20 backdrop-blur-xl rounded-2xl p-5 border border-accent-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">This Month</p>
                    <p className="font-display text-3xl font-bold text-white">2,847+</p>
                    <p className="text-sm text-accent-400">Services Completed</p>
                  </div>
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-slate-900 flex items-center justify-center text-white text-xs font-medium">
                        {['JK', 'AM', 'PW', 'KT'][i]}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="container-app">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-2 text-slate-600">
              <CheckCircle className="w-5 h-5 text-accent-500" />
              <span className="text-sm font-medium">Licensed Business</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Shield className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium">SSL Secured</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Clock className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-medium">24/7 Support</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Users className="w-5 h-5 text-violet-500" />
              <span className="text-sm font-medium">10,000+ Served</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="services" className="section bg-slate-50">
        <div className="container-app">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Explore our comprehensive range of digital services organized by category.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-48 rounded-2xl bg-white animate-pulse shadow-sm" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category, index) => {
                const IconComponent = categoryIconMap[category.slug];
                const styleConfig = categoryImages[category.slug] || {
                  gradient: 'from-slate-600 to-slate-700',
                  accent: 'bg-slate-100 text-slate-600',
                };
                return (
                  <Link
                    key={category.id}
                    to={`/category/${category.slug}`}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${styleConfig.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    <div className="relative p-6 group-hover:text-white transition-colors">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${styleConfig.accent} group-hover:bg-white/20 group-hover:text-white transition-all`}>
                        {IconComponent ? <IconComponent className="w-7 h-7" /> : <Zap className="w-7 h-7" />}
                      </div>
                      <h3 className="font-display font-semibold text-navy-800 group-hover:text-white mb-1 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-slate-500 group-hover:text-white/80 line-clamp-2 transition-colors">
                        {category.description}
                      </p>
                      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Popular Services */}
      <section className="section bg-white">
        <div className="container-app">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900">
                Popular Services
              </h2>
              <p className="text-slate-600 mt-1">Most requested services this month</p>
            </div>
            <Link
              to="#all-services"
              className="group flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-56 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularServices.map((service, index) => {
                const IconComponent = categoryIconMap[service.category?.slug || ''];
                const styleConfig = categoryImages[service.category?.slug || ''] || {
                  gradient: 'from-slate-600 to-slate-700',
                  accent: 'bg-slate-100 text-slate-600',
                };
                return (
                  <Link
                    key={service.id}
                    to={`/services/${service.slug}`}
                    className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Service Image/Gradient Header */}
                    <div className={`h-32 bg-gradient-to-br ${styleConfig.gradient} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                          {IconComponent ? (
                            <IconComponent className="w-6 h-6 text-white" />
                          ) : (
                            <Zap className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white text-sm font-medium">
                          KES {service.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Service Info */}
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-navy-800 group-hover:text-primary-600 transition-colors line-clamp-1 mb-2">
                        {service.name}
                      </h3>
                      <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                        {service.description || `Professional ${service.name} services delivered fast and securely.`}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 uppercase tracking-wider">
                          {service.category?.name?.split(' ')[0]}
                        </span>
                        <span className="flex items-center gap-1 text-sm font-medium text-primary-600 group-hover:underline">
                          Get Started
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-gradient-to-b from-slate-900 to-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

        <div className="container-app relative">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Whizpoint?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We're committed to delivering exceptional digital services with unmatched speed and security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-slate-400">
                Most orders completed within hours. We value your time and guarantee swift turnaround.
              </p>
            </div>

            <div className="group bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-accent-500/50 hover:bg-accent-500/5 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center mb-6 shadow-lg shadow-accent-500/30 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">
                Bank-Grade Security
              </h3>
              <p className="text-slate-400">
                256-bit encryption, secure data handling, and strict confidentiality protocols protect your information.
              </p>
            </div>

            <div className="group bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">
                24/7 Support
              </h3>
              <p className="text-slate-400">
                Dedicated support team available round the clock via WhatsApp, phone, and live chat.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10,000+', label: 'Happy Clients', icon: Users },
              { value: '50+', label: 'Services Offered', icon: Zap },
              { value: '99%', label: 'Success Rate', icon: CheckCircle },
              { value: '24/7', label: 'Support Available', icon: Headphones },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-6 h-6 text-primary-400 mx-auto mb-3" />
                <p className="font-display text-4xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container-app relative text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Join thousands of satisfied clients who trust Whizpoint for their digital service needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/#services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-600 font-semibold hover:bg-slate-100 transition-colors shadow-lg"
            >
              Browse All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`https://wa.me/${CONFIG.BUSINESS_PHONE.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/20 text-white font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/20"
            >
              <Phone className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

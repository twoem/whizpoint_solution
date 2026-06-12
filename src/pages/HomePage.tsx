import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  FileText,
  Shield,
  Building,
  Code,
  GraduationCap,
  Map,
  Landmark,
  Zap,
  CheckCircle,
  Clock,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { CONFIG } from '../config/constants';
import { getCategories, getServices, searchServices } from '../lib/supabase';
import type { Category, Service } from '../types';

const categoryIcons: Record<string, React.ReactNode> = {
  'tax-kra-services': <FileText className="w-6 h-6" />,
  'ecitizen-ntsa-services': <Shield className="w-6 h-6" />,
  'business-legal-compliance': <Building className="w-6 h-6" />,
  'software-web-development': <Code className="w-6 h-6" />,
  'academic-project-services': <GraduationCap className="w-6 h-6" />,
  'land-housing-immigration': <Map className="w-6 h-6" />,
  'education-financial-portals': <Landmark className="w-6 h-6" />,
  'utility-everyday-services': <Zap className="w-6 h-6" />,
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

  const popularServices = services.slice(0, 6);

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDI0MzAiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

        <div className="container-app relative py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Fast, Reliable Digital Services</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Your One-Stop Portal for{' '}
              <span className="text-gradient bg-gradient-to-r from-primary-400 to-accent-400">
                Kenyan Digital Services
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              KRA tax filing, eCitizen, NTSA, business registration, and more. Professional
              cyber services delivered with speed and security.
            </p>

            {/* Search Box */}
            <div className="relative max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
                  placeholder="What service do you need today? e.g., File Nil Return"
                  className="w-full px-6 py-5 pl-14 text-lg rounded-2xl bg-white text-navy-800 placeholder:text-slate-400 shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/30"
                />
                <button
                  onClick={() => searchQuery && navigate(`/services/${searchResults[0]?.slug}`)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-3 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors"
                >
                  Search
                </button>
              </div>

              {/* Search Results Dropdown */}
              {showResults && (
                <div className="absolute inset-x-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                  {isSearching ? (
                    <div className="p-6 text-center text-slate-500">
                      <div className="animate-spin w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full mx-auto mb-2" />
                      Searching...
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
                          <div>
                            <p className="font-medium text-navy-800">{service.name}</p>
                            <p className="text-sm text-slate-500">{service.category?.name}</p>
                          </div>
                          <span className="font-semibold text-primary-600">
                            KES {service.price.toLocaleString()}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : searchQuery.length >= 2 ? (
                    <div className="p-6 text-center text-slate-500">
                      No services found for "{searchQuery}"
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent-400" />
                <span>50+ Services</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-400" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent-400" />
                <span>100% Secure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* Categories Section */}
      <section id="services" className="section bg-slate-50">
        <div className="container-app">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our Service Categories
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Browse through our comprehensive range of digital services tailored for
              individuals and businesses in Kenya.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-40 rounded-2xl bg-slate-200 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === category.slug ? null : category.slug
                    )
                  }
                  className={`card p-6 text-left transition-all duration-300 ${
                    selectedCategory === category.slug
                      ? 'ring-2 ring-primary-500 border-primary-200'
                      : ''
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                      selectedCategory === category.slug
                        ? 'bg-primary-100 text-primary-600'
                        : 'bg-slate-100 text-navy-600'
                    }`}
                  >
                    {categoryIcons[category.slug] || <FileText className="w-6 h-6" />}
                  </div>
                  <h3 className="font-display font-semibold text-navy-800 mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {category.description}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services Grid */}
      <section className="section bg-white">
        <div className="container-app">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900">
                {selectedCategory
                  ? categories.find((c) => c.slug === selectedCategory)?.name
                  : 'Popular Services'}
              </h2>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="text-sm text-primary-600 hover:text-primary-700 mt-1"
                >
                  Clear filter
                </button>
              )}
            </div>
            <Link
              to={selectedCategory ? `/category/${selectedCategory}` : '#'}
              className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              View all <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(selectedCategory ? filteredServices : popularServices).map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  className="card p-6 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-navy-600 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                      {categoryIcons[service.category?.slug || ''] || (
                        <FileText className="w-6 h-6" />
                      )}
                    </div>
                    <span className="badge badge-primary">KES {service.price}</span>
                  </div>

                  <h3 className="font-display font-semibold text-navy-800 mb-2 group-hover:text-primary-600 transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{service.category?.name}</span>
                    <span className="text-sm font-medium text-primary-600 group-hover:underline">
                      Get Started
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-navy-900">
        <div className="container-app">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose {CONFIG.BUSINESS_NAME.split(' ')[0]}?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We're committed to delivering exceptional service with speed, security, and
              professionalism.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-navy-800/50 rounded-2xl p-8 border border-navy-700">
              <div className="w-14 h-14 rounded-2xl bg-primary-500/20 flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-primary-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-slate-400">
                Most services are completed within hours, not days. We value your time and
                deliver results quickly.
              </p>
            </div>

            <div className="bg-navy-800/50 rounded-2xl p-8 border border-navy-700">
              <div className="w-14 h-14 rounded-2xl bg-accent-500/20 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-accent-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">
                100% Secure
              </h3>
              <p className="text-slate-400">
                Your data is encrypted and protected. We follow strict security protocols
                to safeguard your information.
              </p>
            </div>

            <div className="bg-navy-800/50 rounded-2xl p-8 border border-navy-700">
              <div className="w-14 h-14 rounded-2xl bg-primary-500/20 flex items-center justify-center mb-6">
                <Headphones className="w-7 h-7 text-primary-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">
                Expert Support
              </h3>
              <p className="text-slate-400">
                Our experienced team provides personalized assistance through every step of
                your service request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary-600 to-navy-700">
        <div className="container-app text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            Join thousands of Kenyans who trust us for their digital service needs.
            Professional, fast, and reliable.
          </p>
          <Link to="#services" className="btn-primary bg-white text-primary-700 hover:bg-slate-100">
            Browse All Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}

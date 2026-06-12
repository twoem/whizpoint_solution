import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, Shield, Building, Code, GraduationCap, Map, Landmark, Zap } from 'lucide-react';
import { getCategories, getServices } from '../lib/supabase';
import type { Category, Service } from '../types';
import { CONFIG } from '../config/constants';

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

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [cats, svcs] = await Promise.all([getCategories(), getServices()]);
        const cat = cats?.find((c) => c.slug === slug);
        setCategory(cat || null);
        setServices(svcs?.filter((s) => s.category?.slug === slug) || []);
      } catch (err) {
        console.error('Failed to load category:', err);
      } finally {
        setLoading(false);
      }
    }
    if (slug) loadData();
  }, [slug]);

  useEffect(() => {
    if (category) {
      document.title = `${category.name} | ${CONFIG.BUSINESS_NAME}`;
    }
  }, [category]);

  if (loading) {
    return (
      <div className="section">
        <div className="container-app">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-slate-200 rounded w-1/3" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 bg-slate-200 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="section">
        <div className="container-app text-center">
          <h1 className="text-2xl font-display font-bold text-navy-800 mb-4">
            Category Not Found
          </h1>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container-app">
        <Link
          to="/#services"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600">
            {categoryIcons[slug || ''] || <FileText className="w-6 h-6" />}
          </div>
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900">
              {category.name}
            </h1>
            <p className="text-slate-600">{category.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="card p-6 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-navy-600 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                  {categoryIcons[slug || ''] || <FileText className="w-6 h-6" />}
                </div>
                <span className="badge badge-primary">KES {service.price}</span>
              </div>

              <h3 className="font-display font-semibold text-navy-800 mb-2 group-hover:text-primary-600 transition-colors">
                {service.name}
              </h3>

              <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                {service.description}
              </p>

              <span className="text-sm font-medium text-primary-600 group-hover:underline">
                Get Started
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

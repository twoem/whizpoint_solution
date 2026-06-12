import { useState, useEffect } from 'react';
import { Search, Save, Loader2, CheckCircle, Edit } from 'lucide-react';
import { getServices } from '../../lib/supabase';
import { supabase } from '../../lib/supabase';
import type { Service, SEOMetadata } from '../../types';

export default function SEOManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [seoData, setSeoData] = useState({
    meta_title: '',
    meta_description: '',
    h1_override: '',
    keywords: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getServices();
        setServices(data || []);
      } catch (err) {
        console.error('Failed to load services:', err);
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, []);

  const handleSelectService = async (service: Service) => {
    setSelectedService(service);
    setSaved(false);
    try {
      const { data } = await supabase
        .from('seo_metadata')
        .select('*')
        .eq('service_id', service.id)
        .single();

      if (data) {
        setSeoData({
          meta_title: data.meta_title || '',
          meta_description: data.meta_description || '',
          h1_override: data.h1_override || '',
          keywords: data.keywords?.join(', ') || '',
        });
      } else {
        setSeoData({
          meta_title: `${service.name} | WHIZPOINT SOLUTIONS`,
          meta_description: service.description || '',
          h1_override: service.name,
          keywords: '',
        });
      }
    } catch (err) {
      setSeoData({
        meta_title: `${service.name} | WHIZPOINT SOLUTIONS`,
        meta_description: service.description || '',
        h1_override: service.name,
        keywords: '',
      });
    }
  };

  const handleSave = async () => {
    if (!selectedService) return;
    setSaving(true);
    try {
      const keywords = seoData.keywords
        .split(',')
        .map((k) => k.trim())
        .filter((k) => k);

      await supabase.from('seo_metadata').upsert(
        {
          service_id: selectedService.id,
          meta_title: seoData.meta_title,
          meta_description: seoData.meta_description,
          h1_override: seoData.h1_override,
          keywords,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'service_id' }
      );

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error('Failed to save SEO:', err);
    } finally {
      setSaving(false);
    }
  };

  const filteredServices = services.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Services List */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services..."
                className="input pl-10"
              />
            </div>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {loading ? (
              <div className="p-8 text-center text-slate-500">Loading...</div>
            ) : (
              filteredServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleSelectService(service)}
                  className={`w-full text-left px-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors ${
                    selectedService?.id === service.id ? 'bg-primary-50 border-l-4 border-l-primary-500' : ''
                  }`}
                >
                  <p className="font-medium text-navy-800 text-sm">{service.name}</p>
                  <p className="text-xs text-slate-500">{service.category?.name}</p>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* SEO Editor */}
      <div className="lg:col-span-2">
        {selectedService ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-navy-800">
                  SEO Settings
                </h2>
                <p className="text-sm text-slate-500">{selectedService.name}</p>
              </div>
              <button
                onClick={handleSave}
                disabled={saving}
                className="btn-primary"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-2">
                  Meta Title
                </label>
                <input
                  type="text"
                  value={seoData.meta_title}
                  onChange={(e) => setSeoData({ ...seoData, meta_title: e.target.value })}
                  className="input"
                  placeholder="Page title shown in search results"
                />
                <p className="mt-1 text-xs text-slate-500">
                  {seoData.meta_title.length}/60 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-2">
                  Meta Description
                </label>
                <textarea
                  value={seoData.meta_description}
                  onChange={(e) => setSeoData({ ...seoData, meta_description: e.target.value })}
                  className="input min-h-[100px] resize-none"
                  placeholder="Brief description shown in search results"
                />
                <p className="mt-1 text-xs text-slate-500">
                  {seoData.meta_description.length}/160 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-2">
                  H1 Override
                </label>
                <input
                  type="text"
                  value={seoData.h1_override}
                  onChange={(e) => setSeoData({ ...seoData, h1_override: e.target.value })}
                  className="input"
                  placeholder="Custom H1 heading (defaults to service name)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-2">
                  Keywords
                </label>
                <input
                  type="text"
                  value={seoData.keywords}
                  onChange={(e) => setSeoData({ ...seoData, keywords: e.target.value })}
                  className="input"
                  placeholder="keyword1, keyword2, keyword3"
                />
                <p className="mt-1 text-xs text-slate-500">Separate keywords with commas</p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="font-display font-semibold text-navy-800 mb-2">Preview</h3>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-primary-700 text-lg font-medium truncate">
                    {seoData.meta_title || 'Page Title'}
                  </p>
                  <p className="text-xs text-green-700 mb-1">whizpoint.app/services/{selectedService.slug}</p>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {seoData.meta_description || 'Page description will appear here...'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
            <Edit className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-navy-800 mb-2">
              Select a Service
            </h3>
            <p className="text-slate-500">
              Choose a service from the list to edit its SEO settings
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

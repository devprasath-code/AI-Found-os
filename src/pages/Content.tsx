import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  Plus, 
  Loader2, 
  Instagram, 
  Twitter, 
  Globe,
  MoreVertical,
  ExternalLink,
  Copy
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import api from '../services/api';
import { generateContentItem } from '../services/ai';
import { useAppStore } from '../store/useStore';

export const Content: React.FC = () => {
  const { businesses, content, setContent } = useAppStore();
  const [selectedBiz, setSelectedBiz] = useState<string>('');
  const [generating, setGenerating] = useState(false);
  const [contentType, setContentType] = useState('Instagram Post');

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data } = await api.get('/tasks/content');
        setContent(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchContent();
  }, []);

  const handleGenerate = async () => {
    if (!selectedBiz) {
      alert('Please select a business first');
      return;
    }

    const business = businesses.find(b => b.id === selectedBiz);
    if (!business) return;

    setGenerating(true);
    try {
      const result = await generateContentItem(business, contentType);
      const { data } = await api.post('/tasks/content', {
        businessId: selectedBiz,
        title: result.title,
        content: result.content,
        hashtags: result.hashtags,
        status: 'published'
      });
      setContent([data, ...content]);
    } catch (err) {
      console.error(err);
      alert('Failed to generate content');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Content Engine</h1>
          <p className="text-zinc-500">Generate high-quality marketing assets for your businesses.</p>
        </div>
        <div className="flex gap-4">
          <div className="w-48">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 ml-1">Business</label>
            <select
              value={selectedBiz}
              onChange={(e) => setSelectedBiz(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
            >
              <option value="" className="bg-zinc-900">Select...</option>
              {businesses.map(b => (
                <option key={b.id} value={b.id} className="bg-zinc-900">{b.name}</option>
              ))}
            </select>
          </div>
          <div className="w-48">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 ml-1">Type</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
            >
              <option value="Instagram Post" className="bg-zinc-900">Instagram Post</option>
              <option value="Twitter Thread" className="bg-zinc-900">Twitter Thread</option>
              <option value="Blog Article" className="bg-zinc-900">Blog Article</option>
              <option value="Email Newsletter" className="bg-zinc-900">Email Newsletter</option>
            </select>
          </div>
          <button
            onClick={handleGenerate}
            disabled={generating || !selectedBiz}
            className="self-end bg-white text-black h-10 px-6 rounded-lg font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Generate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {content.length === 0 ? (
          <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-3xl">
            <FileText className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-zinc-500">No content generated yet</h3>
            <p className="text-sm text-zinc-600">Select a business and content type to get started.</p>
          </div>
        ) : (
          content.map((item) => (
            <GlassCard key={item.id} className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  {item.title.toLowerCase().includes('instagram') ? <Instagram className="w-4 h-4 text-pink-500" /> :
                   item.title.toLowerCase().includes('twitter') ? <Twitter className="w-4 h-4 text-blue-400" /> :
                   <Globe className="w-4 h-4 text-emerald-400" />}
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    {businesses.find(b => b.id === item.businessId)?.name || 'Business'}
                  </span>
                </div>
                <button className="text-zinc-600 hover:text-white transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-lg font-bold text-white mb-3 leading-tight">{item.title}</h3>
              <p className="text-sm text-zinc-400 line-clamp-6 mb-4 flex-1 leading-relaxed">
                {item.content}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {item.hashtags?.map((tag: string, i: number) => (
                  <span key={i} className="text-[10px] text-zinc-500 bg-white/5 px-2 py-0.5 rounded">
                    #{tag.replace('#', '')}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 mt-auto">
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all">
                  <Copy className="w-3 h-3" />
                  Copy
                </button>
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all">
                  <ExternalLink className="w-3 h-3" />
                  Preview
                </button>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
};

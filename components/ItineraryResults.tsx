import React, { useState } from 'react';
import { TravelResult, GroundingChunk } from '../types';
import { ExternalLink, MapPin, Globe, Share2, Printer, Copy, Check, Info, Star, DollarSign, Zap, Navigation } from 'lucide-react';

interface Props {
  result: TravelResult;
  onReset: () => void;
}

const ItineraryResults: React.FC<Props> = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const parseTextWithLinks = (text: string) => {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      parts.push(
        <a 
          key={match.index}
          href={match[2]} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-700 font-bold underline inline-flex items-center gap-1 transition-colors"
        >
          {match[1]} <ExternalLink size={12} />
        </a>
      );
      lastIndex = linkRegex.lastIndex;
    }
    
    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }
    
    return parts.length > 0 ? parts : text;
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      // Headers
      if (line.startsWith('###')) {
        const text = line.replace('###', '').trim();
        const starsMatch = text.match(/[⭐★]+/);
        const titleWithoutStars = starsMatch ? text.replace(starsMatch[0], '').trim() : text;

        return (
          <h3 key={i} className="text-xl font-bold mt-8 mb-4 text-slate-800 flex flex-wrap items-center gap-2 group">
            <div className="w-1.5 h-6 bg-blue-500 rounded-full group-hover:scale-y-125 transition-transform" /> 
            <span>{titleWithoutStars}</span>
            {starsMatch && (
              <span className="text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded-lg text-sm flex items-center gap-1">
                {starsMatch[0]}
              </span>
            )}
          </h3>
        );
      }
      if (line.startsWith('##')) {
        return <h2 key={i} className="text-2xl font-black mt-10 mb-6 text-slate-900 border-b border-slate-100 pb-3">{line.replace('##', '').trim()}</h2>;
      }
      if (line.startsWith('#')) {
        return <h1 key={i} className="text-4xl font-black mt-4 mb-8 gradient-text leading-tight">{line.replace('#', '').trim()}</h1>;
      }

      // Special handling for Price Category
      if (line.toLowerCase().includes('**price category**:')) {
        const value = line.split(':').pop()?.trim().replace(/\[|\]/g, '');
        return (
          <div key={i} className="flex items-center gap-2 mb-3">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Price Level:</span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-green-700 font-black text-xs">
              <DollarSign size={12} /> {value}
            </span>
          </div>
        );
      }

      // Special handling for Amenities
      if (line.toLowerCase().includes('**amenities**:')) {
        const items = line.split(':').pop()?.trim().replace(/\[|\]/g, '').split(',').map(s => s.trim());
        if (items && items.length > 0) {
          return (
            <div key={i} className="flex flex-wrap gap-2 my-4">
              {items.map((item, idx) => (
                <span key={idx} className="px-3 py-1 rounded-xl bg-slate-50 text-slate-600 text-[11px] font-bold border border-slate-200/50 flex items-center gap-1">
                  <Zap size={10} className="text-blue-500" /> {item}
                </span>
              ))}
            </div>
          );
        }
      }

      // CTA Links
      if (line.toLowerCase().includes('book now') && line.includes('](')) {
        const match = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (match) {
          return (
            <div key={i} className="my-8">
              <a 
                href={match[2]} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-base hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-500/20 transition-all active:scale-95 group/book"
              >
                <Globe size={18} className="group-hover/book:rotate-12 transition-transform" />
                {match[1]}
              </a>
            </div>
          );
        }
      }

      // List items
      if (line.startsWith('-') || line.startsWith('*')) {
        const text = line.substring(1).trim();
        const parts = text.split('**');
        
        return (
          <li key={i} className="ml-6 mb-3 text-slate-700 list-disc marker:text-blue-500">
            {parts.map((part, index) => {
              if (index % 2 === 1) {
                return <strong key={index} className="text-slate-900 font-bold">{parseTextWithLinks(part)}</strong>;
              }
              return parseTextWithLinks(part);
            })}
          </li>
        );
      }

      if (line.trim() === '') return <div key={i} className="h-2" />;
      
      const parts = line.split('**');
      return (
        <p key={i} className="mb-4 text-slate-600 leading-relaxed">
          {parts.map((part, index) => {
            if (index % 2 === 1) {
              return <strong key={index} className="text-slate-900 font-bold">{parseTextWithLinks(part)}</strong>;
            }
            return parseTextWithLinks(part);
          })}
        </p>
      );
    });
  };

  return (
    <div className="space-y-8 animate-in print:bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <button 
          onClick={onReset}
          className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-1 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Start New Search
        </button>
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur shadow-sm p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={handleCopy}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              copied ? 'bg-green-600 text-white' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-100 text-slate-700 transition-all"
          >
            <Printer size={16} />
            PDF
          </button>
        </div>
      </div>

      <div className="bg-white p-8 md:p-16 rounded-[2.5rem] shadow-2xl border border-slate-100 relative overflow-hidden print:shadow-none print:p-0 print:border-none">
        <div className="prose prose-slate max-w-none">
          {renderContent(result.content)}
        </div>

        {result.groundingLinks.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-100 print:hidden">
            <div className="flex items-center gap-2 mb-8">
              <Navigation size={18} className="text-blue-500" />
              <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Verified Map & Web Resources</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {result.groundingLinks.map((chunk, idx) => {
                const title = chunk.maps?.title || chunk.web?.title || 'Resource';
                const isMap = !!chunk.maps;
                return (
                  <a
                    key={idx}
                    href={chunk.maps?.uri || chunk.web?.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 border border-slate-100 transition-all group"
                  >
                    <div className={`p-3 rounded-xl ${isMap ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                      {isMap ? <MapPin size={22} /> : <Globe size={22} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate leading-tight mb-1">{title}</p>
                      <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider flex items-center gap-1">
                        {isMap ? 'Google Maps' : 'Visit Source'} <ExternalLink size={10} />
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItineraryResults;
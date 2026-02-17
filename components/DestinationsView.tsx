import React from 'react';
import { POPULAR_DESTINATIONS_INDIA } from '../constants';
import { Compass, ArrowRight, Star } from 'lucide-react';

interface Props {
  onPlanTrip: (destination: string) => void;
}

const DestinationsView: React.FC<Props> = ({ onPlanTrip }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    // Replace with a placeholder gradient if the external image fails
    target.style.display = 'none';
    const parent = target.parentElement;
    if (parent) {
      parent.classList.add('bg-gradient-to-br', 'from-slate-200', 'to-slate-300', 'flex', 'items-center', 'justify-center');
      const placeholder = document.createElement('div');
      placeholder.className = 'text-slate-400 font-bold text-xs uppercase tracking-widest';
      placeholder.innerText = 'Image Unavailable';
      parent.appendChild(placeholder);
    }
  };

  return (
    <div className="space-y-16 py-8">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-black uppercase tracking-widest mb-2">
          Featured Destinations
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Incredible <span className="text-blue-600">India</span>
        </h1>
        <p className="text-slate-500 text-lg font-medium">
          From the majestic Himalayas to the tranquil backwaters, explore the timeless beauty and diverse culture of the Indian subcontinent.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {POPULAR_DESTINATIONS_INDIA.map((dest) => (
          <div 
            key={dest.id} 
            className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full"
          >
            <div className="relative h-64 overflow-hidden bg-slate-100">
              <img 
                src={dest.image} 
                alt={dest.name} 
                onError={handleImageError}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-6 left-6 z-10">
                <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                  {dest.category}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
            </div>
            
            <div className="p-8 flex flex-col flex-1 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-yellow-500 mb-1">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                  {dest.name}
                </h3>
                <p className="text-sm font-bold text-slate-400 italic">
                  "{dest.tagline}"
                </p>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed flex-1">
                {dest.description}
              </p>

              <button 
                onClick={() => onPlanTrip(dest.name)}
                className="w-full mt-4 flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-50 text-slate-900 font-black hover:bg-blue-600 hover:text-white transition-all group/btn"
              >
                Plan this Journey
                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-32 -mb-32" />
        
        <div className="relative z-10 space-y-6 max-w-xl mx-auto">
          <Compass size={48} className="mx-auto text-blue-400 animate-pulse mb-4" />
          <h2 className="text-3xl font-black tracking-tight">Can't find your ideal spot?</h2>
          <p className="text-slate-400 font-medium">
            Our AI can plan a trip to any corner of India (or the world). Just tell us what you're looking for and we'll handle the rest.
          </p>
          <button 
            onClick={() => onPlanTrip('')}
            className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black hover:bg-blue-500 hover:text-white transition-all"
          >
            Start Custom Planning
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationsView;
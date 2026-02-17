import React, { useState } from 'react';
import { Search, MapPin, Navigation, Hotel, Loader2, Sparkles } from 'lucide-react';
import { searchHotels, resolveLocationWithAI } from '../services/gemini';
import { TravelResult } from '../types';
import ItineraryResults from './ItineraryResults';

const HotelsView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [result, setResult] = useState<TravelResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const hotels = await searchHotels(query);
      setResult(hotels);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNearby = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setIsLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          setIsRefining(true);
          // First resolve the accurate location name with AI to avoid the "90km off" issue
          const accurateLocation = await resolveLocationWithAI(lat, lng);
          setQuery(accurateLocation);
          setIsRefining(false);

          const hotels = await searchHotels(accurateLocation, { latitude: lat, longitude: lng });
          setResult(hotels);
        } catch (err: any) {
          setError(err.message);
        } finally {
          setIsLoading(false);
          setIsRefining(false);
        }
      },
      (err) => {
        setIsLoading(false);
        setError("Unable to retrieve your location. Please check your permissions.");
      }
    );
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto py-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
          Find Your Perfect <span className="gradient-text">Stay</span>
        </h1>
        <p className="text-slate-500 font-medium">Verified hotel recommendations powered by real-time Google Maps data.</p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 space-y-6">
        <form onSubmit={handleSearch} className="relative group">
          <input
            type="text"
            placeholder="Where are you going? (e.g. New York, London, Tokyo...)"
            className="w-full pl-14 pr-32 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium shadow-inner"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-500 group-focus-within:scale-110 transition-transform" size={24} />
          <button
            type="submit"
            disabled={isLoading || !query}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading && !isRefining ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            Search
          </button>
        </form>

        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] flex-1 bg-slate-100" />
          <span className="text-xs font-black text-slate-300 uppercase tracking-widest">or</span>
          <div className="h-[1px] flex-1 bg-slate-100" />
        </div>

        <button
          onClick={handleNearby}
          disabled={isLoading || isRefining}
          className="w-full flex flex-col items-center justify-center gap-2 py-6 rounded-2xl border-2 border-dashed border-blue-200 text-blue-600 font-black hover:bg-blue-50 hover:border-blue-300 transition-all group"
        >
          <div className="flex items-center gap-3">
            {isLoading || isRefining ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <Navigation size={20} className="group-hover:rotate-12 transition-transform" />
            )}
            {isRefining ? 'Refining with AI Search...' : 'Find Hotels Near My Current Location'}
          </div>
          {isRefining && (
            <span className="text-[10px] font-medium text-blue-400 uppercase tracking-widest animate-pulse flex items-center gap-1">
              <Sparkles size={10} /> Correcting coordinate drift...
            </span>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-center text-sm font-medium animate-pulse">
          {error}
        </div>
      )}

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-6 px-4">
            <Hotel className="text-blue-500" size={24} />
            <h2 className="text-2xl font-black text-slate-900">Recommended Hotels in {query}</h2>
          </div>
          <ItineraryResults result={result} onReset={() => setResult(null)} />
        </div>
      )}
    </div>
  );
};

export default HotelsView;
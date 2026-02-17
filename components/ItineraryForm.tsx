import React, { useState, useEffect } from 'react';
import { Persona, ItineraryRequest } from '../types';
import { INTEREST_OPTIONS } from '../constants';
import { Search, MapPin, Calendar, Users, Pen, Moon, MessageSquare, Compass, Wallet, Navigation, Loader2, X, Sparkles } from 'lucide-react';
import { resolveLocationWithAI } from '../services/gemini';

interface Props {
  persona: Persona;
  onSubmit: (data: ItineraryRequest) => void;
  isLoading: boolean;
  initialDestination?: string;
}

const ItineraryForm: React.FC<Props> = ({ persona, onSubmit, isLoading, initialDestination = '' }) => {
  const [origin, setOrigin] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [lastCoords, setLastCoords] = useState<{lat: number, lng: number} | null>(null);
  const [destination, setDestination] = useState(initialDestination);
  const [duration, setDuration] = useState(3);
  const [nights, setNights] = useState(2);
  const [interests, setInterests] = useState<string[]>([]);
  const [extraPreferences, setExtraPreferences] = useState('');
  const [clientName, setClientName] = useState('');
  const [groupSize, setGroupSize] = useState(2);
  const [tone, setTone] = useState('Inspirational');
  const [budget, setBudget] = useState('');

  useEffect(() => {
    if (initialDestination) setDestination(initialDestination);
  }, [initialDestination]);

  const handleRefine = async () => {
    if (!lastCoords) return;
    setIsRefining(true);
    try {
      const accurateName = await resolveLocationWithAI(lastCoords.lat, lastCoords.lng);
      setOrigin(accurateName);
    } catch (error) {
      console.error("AI Refinement failed", error);
    } finally {
      setIsRefining(false);
    }
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setIsDetecting(true);
    const geoOptions = {
      enableHighAccuracy: true, 
      timeout: 25000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLastCoords({ lat: latitude, lng: longitude });
        setOrigin(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
            { headers: { 'Accept-Language': 'en', 'User-Agent': 'SanchariTravelPlanner/1.0' } }
          );
          if (!response.ok) throw new Error('Geocoding failed');
          const data = await response.json();
          const addr = data.address || {};
          const locality = addr.suburb || addr.neighbourhood || addr.village || addr.city || addr.town || addr.state;
          const finalName = locality ? `${locality}, ${addr.country || ''}` : `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          setOrigin(finalName);
        } catch (error) {
          console.warn("Lookup failed, staying with coords");
        } finally {
          setIsDetecting(false);
        }
      },
      (error) => {
        setIsDetecting(false);
        alert("Location access failed. Please type your city manually.");
      },
      geoOptions
    );
  };

  const handleInterestToggle = (interest: string) => {
    setInterests(prev => prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onSubmit({ origin, destination, duration, nights, interests, extraPreferences, persona, clientName, groupSize, tone, budget });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3 md:col-span-2">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center justify-between px-1">
            <span className="flex items-center gap-2"><Navigation size={14} className="text-blue-500" /> Current Location</span>
            {lastCoords && !isDetecting && !isRefining && (
              <button 
                type="button" 
                onClick={handleRefine}
                className="text-[10px] font-black text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-lg transition-all"
              >
                <Sparkles size={10} /> Wrong? Refine with AI
              </button>
            )}
          </label>
          <div className="relative group">
            <input
              type="text"
              placeholder="e.g. Mumbai, India or New York, USA"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium pr-32"
              value={origin}
              onChange={(e) => {
                setOrigin(e.target.value);
                if (!e.target.value) setLastCoords(null);
              }}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {origin && (
                <button type="button" onClick={() => { setOrigin(''); setLastCoords(null); }} className="p-2 text-slate-400 hover:text-red-500"><X size={16} /></button>
              )}
              <button
                type="button"
                onClick={detectLocation}
                disabled={isDetecting || isRefining}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-all shadow-sm active:scale-95 disabled:opacity-50"
              >
                {isDetecting || isRefining ? <Loader2 size={14} className="animate-spin" /> : <MapPin size={14} />}
                {isDetecting ? 'Detecting...' : isRefining ? 'Refining...' : 'Detect'}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3 md:col-span-2">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
            <MapPin size={14} className="text-blue-500" /> Target Destination
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Kyoto, Japan or Amalfi Coast, Italy"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
            <Calendar size={14} className="text-blue-500" /> Total Days
          </label>
          <input
            required type="number" min="1" max="60"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
            value={duration}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1;
              setDuration(val);
              if (nights >= val) setNights(Math.max(0, val - 1));
            }}
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
            <Moon size={14} className="text-blue-500" /> Total Nights
          </label>
          <input
            required type="number" min="0" max="60"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
            value={nights}
            onChange={(e) => setNights(parseInt(e.target.value) || 0)}
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
            <Wallet size={14} className="text-blue-500" /> Budget Range (Optional)
          </label>
          <input
            type="text" placeholder="e.g. $2000 total or 'Economy'"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
        </div>

        <div className="space-y-3">
          {persona === Persona.AGENCY ? (
            <>
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                <Pen size={14} className="text-blue-500" /> Client Identifier
              </label>
              <input
                type="text" placeholder="Name or Reference #"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </>
          ) : (
            <>
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                <Users size={14} className="text-blue-500" /> Travelers
              </label>
              <input
                type="number" min="1"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
                value={groupSize}
                onChange={(e) => setGroupSize(parseInt(e.target.value) || 1)}
              />
            </>
          )}
        </div>
      </div>

      <div className="space-y-5">
        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] block px-1">Vibe & Interests</label>
        <div className="flex flex-wrap gap-3">
          {INTEREST_OPTIONS.map((interest) => (
            <button
              key={interest} type="button" onClick={() => handleInterestToggle(interest)}
              className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all border-2 ${
                interests.includes(interest) ? 'bg-blue-600 text-white border-blue-600 shadow-xl' : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
          <MessageSquare size={14} className="text-blue-500" /> Special Requirements
        </label>
        <textarea
          rows={3} placeholder="Dietary needs, mobility concerns, or specific landmarks..."
          className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium resize-none"
          value={extraPreferences}
          onChange={(e) => setExtraPreferences(e.target.value)}
        />
      </div>

      <button
        disabled={isLoading || !destination}
        type="submit"
        className="group w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-blue-600 hover:shadow-blue-500/40 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4"
      >
        {isLoading ? (
          <><div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />Initializing AI Planner...</>
        ) : (
          <><Compass size={24} className="group-hover:rotate-45 transition-transform duration-500" />Generate Itinerary</>
        )}
      </button>
    </form>
  );
};

export default ItineraryForm;
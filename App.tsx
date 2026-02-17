
import React, { useState, ErrorInfo, ReactNode } from 'react';
import Header from './components/Header';
import Logo from './components/Logo';
import PersonaSelector from './components/PersonaSelector';
import ItineraryForm from './components/ItineraryForm';
import ItineraryResults from './components/ItineraryResults';
import HotelsView from './components/HotelsView';
import DestinationsView from './components/DestinationsView';
import AuthView from './components/AuthView';
import { Persona, ItineraryRequest, TravelResult, User } from './types';
import { generateTravelPlan } from './services/gemini';
import { Sparkles, AlertTriangle, ShieldCheck, Globe2, Zap } from 'lucide-react';

/**
 * Global Error Boundary to prevent white-screen crashes in production.
 */
interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 text-center">
          <div className="max-w-md space-y-6">
            <div className="inline-flex p-4 rounded-full bg-red-100 text-red-600">
              <AlertTriangle size={48} />
            </div>
            <h1 className="text-3xl font-black text-slate-900">Something went wrong</h1>
            <p className="text-slate-500 font-medium">We encountered an unexpected error. Please refresh the page or check your connection.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black hover:bg-blue-600 transition-all"
            >
              Restart Sanchari
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'planner' | 'hotels' | 'destinations'>('planner');
  const [persona, setPersona] = useState<Persona>(Persona.INDIVIDUAL);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TravelResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [prefilledDestination, setPrefilledDestination] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);

  const handleGenerate = async (data: ItineraryRequest) => {
    setLoading(true);
    setError(null);
    try {
      const plan = await generateTravelPlan(data);
      setResult(plan);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred while communicating with the AI.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setPrefilledDestination('');
  };

  const handleTabChange = (tab: 'planner' | 'hotels' | 'destinations') => {
    setActiveTab(tab);
    setResult(null);
    setError(null);
  };

  const handlePlanDestination = (dest: string) => {
    setPrefilledDestination(dest);
    setActiveTab('planner');
    setResult(null);
    setError(null);
    setTimeout(() => {
      document.getElementById('builder-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#fdfdfd]">
        <Header 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
          user={user}
          onLogout={() => setUser(null)}
          onOpenAuth={() => setShowAuth(true)}
        />
        
        {showAuth && (
          <AuthView 
            onLogin={(u) => { setUser(u); setShowAuth(false); }} 
            onClose={() => setShowAuth(false)} 
          />
        )}

        <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" role="main">
          
          {activeTab === 'planner' ? (
            <>
              {!result && (
                <div className="text-center mb-16 space-y-6 animate-in fade-in slide-in-from-top-4 duration-1000">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest">
                    <Sparkles size={14} /> AI-Grounded Travel Intelligence
                  </div>
                  <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.95]">
                    The Future of <br />
                    <span className="gradient-text">Personalized Travel</span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
                    Sanchari uses Gemini 2.5 Flash & Groq Llama 3.3 to build itineraries grounded in real-time Maps and Search data.
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-100 shadow-sm">
                      <ShieldCheck size={16} className="text-green-500" />
                      <span className="text-xs font-bold text-slate-600">Verified Places</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-100 shadow-sm">
                      <Globe2 size={16} className="text-blue-500" />
                      <span className="text-xs font-bold text-slate-600">Real-time Search</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-100 shadow-sm">
                      <Zap size={16} className="text-orange-500" />
                      <span className="text-xs font-bold text-slate-600">Smart Fallback</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="max-w-4xl mx-auto space-y-12">
                {!result ? (
                  <>
                    <div className="space-y-4">
                      <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] text-center">I am planning as...</h2>
                      <PersonaSelector selected={persona} onSelect={setPersona} />
                    </div>
                    
                    <div id="builder-form" className="transition-all duration-500">
                      <ItineraryForm 
                        persona={persona} 
                        onSubmit={handleGenerate} 
                        isLoading={loading}
                        initialDestination={prefilledDestination}
                      />
                    </div>

                    {error && (
                      <div role="alert" className="p-8 rounded-[2.5rem] bg-red-50 border border-red-100 text-red-700 text-center font-bold animate-in zoom-in duration-300 shadow-inner">
                        <AlertTriangle className="mx-auto mb-3 text-red-500" size={32} />
                        <h3 className="text-xl mb-2">Connection Issue</h3>
                        <p className="text-sm font-medium opacity-80">{error}</p>
                        <div className="mt-6 flex justify-center">
                          <button onClick={() => window.location.reload()} className="text-xs font-black uppercase tracking-widest bg-red-100 px-6 py-2 rounded-full hover:bg-red-200 transition-all">Reload Page</button>
                        </div>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700 cursor-default">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-black">100k+</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">Grounded Points</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-black">2 Providers</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">Always Online</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-black">Real-time</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">Maps Sync</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl font-black">0 Latency</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">Edge Ops</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <ItineraryResults result={result} onReset={handleReset} />
                )}
              </div>
            </>
          ) : activeTab === 'hotels' ? (
            <HotelsView />
          ) : (
            <DestinationsView onPlanTrip={handlePlanDestination} />
          )}
        </main>

        <footer className="bg-white border-t border-slate-100 py-16 mt-12 no-print" role="contentinfo">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-8">
            <div className="flex items-center justify-center gap-3">
              <Logo className="w-10 h-10" aria-hidden="true" />
              <span className="font-black text-slate-900 tracking-tight text-xl">Sanchari</span>
            </div>
            <p className="text-sm text-slate-500 font-medium max-w-lg mx-auto leading-relaxed italic">
              "Your journey is our blueprint. We leverage state-of-the-art AI to ensure every mile is verified and every stop is spectacular."
            </p>
            <nav className="flex justify-center flex-wrap gap-10 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]" aria-label="Footer Navigation">
              <a href="#" className="hover:text-blue-600 transition-colors">Safety</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Open API</a>
              <a href="mailto:support@sanchari.travel" className="hover:text-blue-600 transition-colors">Support</a>
            </nav>
            <div className="pt-8 text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              &copy; 2025 Sanchari Engineering Group • Made with passion for explorers.
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
};

export default App;

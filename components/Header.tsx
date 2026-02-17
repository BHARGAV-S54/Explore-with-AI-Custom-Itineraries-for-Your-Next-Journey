
import React from 'react';
import Logo from './Logo';
import { User as UserType } from '../types';
import { LogOut, User, ChevronDown } from 'lucide-react';

interface HeaderProps {
  activeTab: 'planner' | 'hotels' | 'destinations';
  onTabChange: (tab: 'planner' | 'hotels' | 'destinations') => void;
  user: UserType | null;
  onLogout: () => void;
  onOpenAuth: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, user, onLogout, onOpenAuth }) => {
  return (
    <header className="sticky top-0 z-50 glass-morphism border-b border-slate-200 no-print" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group focus-within:ring-2 focus-within:ring-blue-500 rounded-lg"
          onClick={() => onTabChange('planner')}
          tabIndex={0}
          role="button"
          aria-label="Go to Planner"
          onKeyDown={(e) => e.key === 'Enter' && onTabChange('planner')}
        >
          <Logo className="w-12 h-12 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
          <span className="text-xl font-bold gradient-text tracking-tight">Sanchari</span>
        </div>
        
        <nav className="hidden md:flex gap-8 text-sm font-bold text-slate-500" aria-label="Main Navigation">
          <button 
            onClick={() => onTabChange('planner')}
            aria-current={activeTab === 'planner' ? 'page' : undefined}
            className={`transition-colors hover:text-blue-600 focus:outline-none focus:text-blue-600 ${activeTab === 'planner' ? 'text-blue-600' : ''}`}
          >
            Planner
          </button>
          <button 
            onClick={() => onTabChange('hotels')}
            aria-current={activeTab === 'hotels' ? 'page' : undefined}
            className={`transition-colors hover:text-blue-600 focus:outline-none focus:text-blue-600 ${activeTab === 'hotels' ? 'text-blue-600' : ''}`}
          >
            Hotels
          </button>
          <button 
            onClick={() => onTabChange('destinations')}
            aria-current={activeTab === 'destinations' ? 'page' : undefined}
            className={`transition-colors hover:text-blue-600 focus:outline-none focus:text-blue-600 ${activeTab === 'destinations' ? 'text-blue-600' : ''}`}
          >
            Destinations
          </button>
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 group relative">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Welcome,</p>
                <p className="text-xs font-black text-slate-900">{user.name}</p>
              </div>
              <button className="flex items-center gap-2 p-1 pl-3 bg-slate-100 rounded-full border border-slate-200 hover:bg-white transition-all peer">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-black">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <ChevronDown size={14} className="mr-2 text-slate-400" />
              </button>
              
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 opacity-0 invisible peer-focus:opacity-100 peer-focus:visible hover:opacity-100 hover:visible transition-all p-2 z-50">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                  <User size={16} /> Profile
                </button>
                <div className="h-px bg-slate-100 my-1 mx-2" />
                <button 
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-black hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/20 active:scale-95 focus:ring-4 focus:ring-blue-500/20"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

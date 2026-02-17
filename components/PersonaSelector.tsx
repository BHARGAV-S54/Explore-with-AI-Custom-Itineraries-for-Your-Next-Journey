
import React from 'react';
import { Persona } from '../types';
import { PERSONA_CONFIG } from '../constants';
import { Plane, Briefcase, PenTool, LucideIcon } from 'lucide-react';

interface Props {
  selected: Persona;
  onSelect: (p: Persona) => void;
}

const iconMap: Record<string, LucideIcon> = {
  Plane,
  Briefcase,
  PenTool
};

const PersonaSelector: React.FC<Props> = ({ selected, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      {(Object.entries(PERSONA_CONFIG) as [Persona, typeof PERSONA_CONFIG[Persona]][]).map(([key, config]) => {
        const Icon = iconMap[config.icon];
        const isSelected = selected === key;
        
        return (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`relative p-6 rounded-2xl text-left transition-all overflow-hidden border-2 ${
              isSelected 
                ? 'border-blue-600 bg-white shadow-xl scale-[1.02]' 
                : 'border-transparent bg-slate-100 hover:bg-slate-200'
            }`}
          >
            <div className={`inline-flex p-3 rounded-xl mb-4 bg-gradient-to-br ${config.gradient} text-white shadow-lg`}>
              <Icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{config.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{config.description}</p>
            {isSelected && (
              <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default PersonaSelector;

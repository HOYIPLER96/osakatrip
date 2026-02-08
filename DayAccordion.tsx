
import React, { useState } from 'react';
import { DayPlan } from './types';
import { AlertCircle, Info, Plus, Minus, Clock, MapPin, ExternalLink, CreditCard } from 'lucide-react';

interface DayAccordionProps {
  day: DayPlan;
  initialOpen?: boolean;
}

const DayAccordion: React.FC<DayAccordionProps> = ({ day, initialOpen = false }) => {
  const [isOpen, setIsOpen] = useState(initialOpen || day.isOpen);

  return (
    <div className={`transition-all duration-700 ${isOpen ? 'mb-16' : 'mb-3'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full group flex items-center justify-between p-6 rounded-[2.5rem] transition-all duration-500 active:scale-[0.98] ${
          isOpen 
          ? 'bg-white shadow-xl shadow-emerald-900/5 border border-emerald-100' 
          : 'bg-white border border-slate-100 shadow-sm'
        }`}
      >
        <div className="flex items-center gap-6">
          <div className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center transition-all duration-500 ${
            isOpen ? 'bg-[#064E3B] text-white shadow-lg rotate-3' : 'bg-slate-50 text-slate-400'
          }`}>
            <span className="text-[7px] font-black uppercase opacity-60">Day</span>
            <span className="text-xl font-black leading-none">{day.id}</span>
          </div>
          <div className="text-left">
            <h3 className="font-black text-slate-900 text-lg tracking-tight mb-0.5">{day.title}</h3>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{day.date}</span>
              <span className="text-[9px] font-black text-[#F97316] uppercase tracking-[0.1em]">{day.dayOfWeek}</span>
            </div>
          </div>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-[#F97316] text-white' : 'bg-slate-100 text-slate-300 group-hover:text-slate-500'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>

      {isOpen && (
        <div className="mt-8 px-4 relative animate-reveal">
          <div className="absolute left-[30px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-emerald-100 via-emerald-50 to-transparent border-l border-dashed border-emerald-200" />
          
          <div className="space-y-12 pb-6">
            {day.timeline.map((item, idx) => (
              <div key={idx} className="relative pl-14 group">
                <div className="absolute left-[-2.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-white ring-[2.5px] ring-[#064E3B] z-10" />
                
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-[#064E3B]">
                      <Clock size={10} /> {item.time}
                    </div>
                    {item.cost && (
                      <div className="flex items-center gap-1.5 bg-orange-50 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-[#F97316]">
                        <CreditCard size={10} /> {item.cost}
                      </div>
                    )}
                  </div>
                  
                  <h4 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
                    {item.activity}
                  </h4>
                  
                  <p className="text-slate-500 text-[14px] leading-relaxed font-medium whitespace-pre-line max-w-sm">
                    {item.description}
                  </p>

                  {item.alert && (
                    <div className={`p-5 rounded-[1.8rem] flex gap-3.5 border ${
                      item.alert.type === 'warning' ? 'bg-amber-50/70 border-amber-100 text-amber-900' : 'bg-emerald-50/70 border-emerald-100 text-emerald-900'
                    }`}>
                      <div className="shrink-0 pt-0.5">
                        {item.alert.type === 'warning' ? <AlertCircle size={18} className="text-amber-500" /> : <Info size={18} className="text-[#064E3B]" />}
                      </div>
                      <div className="text-[11px]">
                        <p className="font-black mb-0.5 uppercase tracking-widest opacity-40">{item.alert.title}</p>
                        <p className="font-bold leading-relaxed">{item.alert.content}</p>
                      </div>
                    </div>
                  )}

                  {item.links && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {item.links.map((link, lIdx) => (
                        <a 
                          key={lIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#064E3B] text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-900/10 active:scale-90 transition-all"
                        >
                          {link.type === 'map' ? <MapPin size={12} /> : <ExternalLink size={12} />}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DayAccordion;

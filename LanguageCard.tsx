
import React from 'react';
import { PHRASE_CATEGORIES } from './constants';
import { Languages, Volume2, Sparkles } from 'lucide-react';

const LanguageCard: React.FC = () => {
  return (
    <div className="bg-white rounded-[3rem] p-8 shadow-xl shadow-emerald-900/5 border border-emerald-50 relative overflow-hidden">
      <div className="absolute top-0 right-8 bg-[#064E3B] text-white px-3 py-6 vertical-text text-[9px] font-black uppercase tracking-[0.4em] rounded-b-xl">
        Travel Info
      </div>

      <div className="flex items-center gap-4 mb-12">
        <div className="w-14 h-14 bg-emerald-50 text-[#064E3B] rounded-2xl flex items-center justify-center shadow-inner">
          <Languages size={22} />
        </div>
        <div>
          <h2 className="text-2xl font-black tracking-tight mb-0.5">实用短语.</h2>
          <p className="text-[9px] font-black text-[#F97316] uppercase tracking-widest">Travel Phrases</p>
        </div>
      </div>
      
      <div className="space-y-12">
        {PHRASE_CATEGORIES.map((cat, idx) => (
          <div key={idx} className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xl">{cat.icon}</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{cat.category}</span>
              <div className="h-[1px] flex-1 bg-slate-100" />
            </div>
            
            <div className="grid gap-5">
              {cat.phrases.map((phrase, pIdx) => (
                <div key={pIdx} className="bg-slate-50/50 p-6 rounded-[2rem] border border-transparent hover:bg-white hover:border-emerald-100 transition-all duration-300 group">
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-xl font-black text-slate-900 font-['Noto_Sans_JP'] tracking-tighter leading-tight group-hover:text-[#064E3B] transition-colors">
                      {phrase.jp}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-[#F97316] font-mono text-[9px] font-black uppercase tracking-widest bg-orange-50 px-2.5 py-1 rounded-md">
                      {phrase.romaji}
                    </div>
                    <div className="text-slate-500 text-[12px] font-bold border-l-2 border-slate-200 pl-3">
                      {phrase.cn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguageCard;

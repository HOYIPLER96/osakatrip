
import React, { useState, useEffect } from 'react';
import { ITINERARY_DATA } from './constants';
import LanguageCard from './LanguageCard';
import DayAccordion from './DayAccordion';
import AIAssistant from './AIAssistant';
import { Compass, Calendar, MapPin, Sparkles, Wind, ArrowDown, Home, Map, BookOpen, MessageCircle } from 'lucide-react';

type ViewType = 'home' | 'itinerary' | 'survival';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [japanTime, setJapanTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Tokyo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      };
      setJapanTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="view-enter space-y-12">
            <section className="grid grid-cols-2 gap-4">
              <div className="bg-[#064E3B] text-white rounded-[2.5rem] p-6 flex flex-col justify-between aspect-square shadow-lg shadow-emerald-900/10">
                <Wind className="text-[#F97316]" size={24} />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Weather</span>
                  <h3 className="text-2xl font-black italic serif-italic">Spring.</h3>
                </div>
              </div>
              <div className="bg-white border border-orange-100 rounded-[2.5rem] p-6 flex flex-col justify-between aspect-square shadow-sm">
                <Calendar className="text-[#F97316]" size={24} />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Duration</span>
                  <h3 className="text-2xl font-black italic serif-italic text-slate-800">08 Days.</h3>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-[3rem] p-8 border border-orange-50 shadow-xl shadow-orange-900/5 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full -mr-16 -mt-16 blur-2xl transition-colors" />
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center">
                    <MapPin size={18} className="text-[#064E3B]" />
                 </div>
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Main Route</h4>
               </div>
               <h3 className="text-3xl font-black tracking-tighter mb-2">Kyoto ⇄ Osaka</h3>
               <p className="text-sm text-slate-500 font-medium leading-relaxed">
                 从京都的古朴石径到大阪的霓虹夜生活，深度探索关西。
               </p>
               <button 
                onClick={() => setCurrentView('itinerary')}
                className="mt-8 w-full py-5 bg-[#064E3B] text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-emerald-900/20"
               >
                 查看行程详情
               </button>
            </section>
          </div>
        );
      case 'itinerary':
        return (
          <div className="view-enter space-y-6">
            <div className="mb-10 px-2 border-l-4 border-[#F97316] pl-6">
              <h2 className="text-4xl font-black tracking-tighter mb-2">行程安排.</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Day-by-Day Chronicles</p>
            </div>
            {ITINERARY_DATA.map((day) => (
              <DayAccordion key={day.id} day={day} />
            ))}
          </div>
        );
      case 'survival':
        return (
          <div className="view-enter space-y-10">
            <div className="mb-10 px-2 border-l-4 border-[#064E3B] pl-6">
              <h2 className="text-4xl font-black tracking-tighter mb-2">旅行指南.</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Survival Phrasebook</p>
            </div>
            <LanguageCard />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pt-10 pb-32 max-w-xl mx-auto px-6 relative">
      <header className="mb-16">
        <div className="flex justify-between items-start mb-10 border-b border-black/5 pb-6">
          <div className="space-y-1">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#F97316]">Kansai Duo / 2025</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#064E3B] animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Local Time: {japanTime}</span>
            </div>
          </div>
          <div className="text-right">
             <span className="block text-[8px] font-black text-slate-300 uppercase tracking-widest">Digital / Edition</span>
          </div>
        </div>

        <div className="relative">
          <h1 className="editorial-title">
            OSAKA KYOTO
            <span className="editorial-subtitle">TRIP</span>
          </h1>
          <div className="flex items-center gap-6 mt-6">
             <div className="flex items-center gap-2">
               <Compass size={14} className="text-[#F97316]" />
               <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#064E3B]">Spring Journey</span>
             </div>
          </div>
        </div>
      </header>

      <main className="mb-24">
        {renderView()}
      </main>

      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-[420px] h-20 glass-concierge rounded-[2.5rem] flex items-center justify-around px-4 z-[100]">
        <button 
          onClick={() => setCurrentView('home')}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'home' ? 'tab-active' : 'tab-inactive'}`}
        >
          <Home size={22} strokeWidth={currentView === 'home' ? 3 : 2} />
          <span className="text-[9px] font-black uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setCurrentView('itinerary')}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'itinerary' ? 'tab-active' : 'tab-inactive'}`}
        >
          <Map size={22} strokeWidth={currentView === 'itinerary' ? 3 : 2} />
          <span className="text-[9px] font-black uppercase tracking-widest">Plans</span>
        </button>
        <button 
          onClick={() => setCurrentView('survival')}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'survival' ? 'tab-active' : 'tab-inactive'}`}
        >
          <BookOpen size={22} strokeWidth={currentView === 'survival' ? 3 : 2} />
          <span className="text-[9px] font-black uppercase tracking-widest">Guide</span>
        </button>
        <div className="w-[1px] h-6 bg-slate-100 mx-2" />
        <AIAssistant triggerOnly />
      </nav>

      <AIAssistant />
    </div>
  );
};

export default App;

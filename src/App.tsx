import React, { useState } from 'react';
import { CalendarDays, Ticket, ClipboardCheck, Map as MapIcon, BookOpen } from 'lucide-react';
import itineraryRaw from '../data/itinerary.json';
import bookingsRaw from '../data/bookings.json';
import placesRaw from '../data/places.json';
import referencesRaw from '../data/references.json';
import couponsRaw from '../data/coupons.json';
import checklistRaw from '../data/checklist.json';
import type {
  ItineraryData,
  BookingsData,
  PlacesData,
  ReferencesData,
  CouponsData,
  ChecklistData,
} from './types';
import { HeroComicIllustration } from './components/ComicIllustrations';
import { ItineraryView } from './components/ItineraryView';
import { BookingsView } from './components/BookingsView';
import { ChecklistView } from './components/ChecklistView';
import { ExploreMapView } from './components/ExploreMapView';
import { ReferencesView } from './components/ReferencesView';

type NavTab = 'itinerary' | 'bookings' | 'checklist' | 'map' | 'references';

const itinerary = itineraryRaw as ItineraryData;
const bookings = bookingsRaw as BookingsData;
const places = placesRaw as PlacesData;
const references = referencesRaw as ReferencesData;
const coupons = couponsRaw as CouponsData;
const checklist = checklistRaw as ChecklistData;

const navItems: { id: NavTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'itinerary', label: '每日行程', shortLabel: '行程', icon: <CalendarDays className="w-5 h-5" aria-hidden="true" /> },
  { id: 'bookings', label: '票券優惠', shortLabel: '票券', icon: <Ticket className="w-5 h-5" aria-hidden="true" /> },
  { id: 'checklist', label: '行前準備', shortLabel: '行前', icon: <ClipboardCheck className="w-5 h-5" aria-hidden="true" /> },
  { id: 'map', label: '探索地圖', shortLabel: '地圖', icon: <MapIcon className="w-5 h-5" aria-hidden="true" /> },
  { id: 'references', label: '靈感庫', shortLabel: '靈感', icon: <BookOpen className="w-5 h-5" aria-hidden="true" /> },
];

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('itinerary');

  return (
    <div className="min-h-screen pb-24 md:pb-10">
      {/* Top Comic Hero Header */}
      <header className="max-w-5xl mx-auto px-4 pt-4 pb-3">
        <div className="comic-panel bg-[#FFFDF9] p-4 md:p-5 overflow-hidden relative">
          <div className="grid md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-6 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 text-xs font-bold bg-[#D94E34] text-white border-2 border-[#1E1B18] rounded-full">
                  2027.01.15 – 01.23
                </span>
                <span className="px-2.5 py-0.5 text-xs font-bold bg-[#F4B942] border-2 border-[#1E1B18] rounded-full">
                  9 天 8 夜 · 2大1小親子旅
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#1E1B18] tracking-tight leading-tight">
                熊本・久留米・福岡
                <span className="block text-lg md:text-xl text-[#D94E34] mt-0.5">
                  冬日九州旅行手冊
                </span>
              </h1>
              <p className="text-xs text-[#57534E]">
                收錄 {places.places.length} 個地圖口袋點 · {references.references.length} 則靈感攻略 · 阿蘇男孩號全景席已確認
              </p>
            </div>

            <div className="md:col-span-6">
              <HeroComicIllustration />
            </div>
          </div>

          {/* Desktop Navigation inside Header */}
          <nav aria-label="主要功能導覽（桌面版）" className="hidden md:flex gap-2.5 mt-4 pt-3 border-t-2 border-dashed border-[#1E1B18]/20">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setActiveTab(item.id)}
                  className={`comic-btn px-4 py-2 text-sm font-bold inline-flex items-center gap-2 cursor-pointer ${
                    active ? 'bg-[#1E1B18] text-white' : 'bg-white text-[#1E1B18] hover:bg-[#FFF8EB]'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="max-w-5xl mx-auto px-4 py-2">
        {activeTab === 'itinerary' && (
          <ItineraryView itinerary={itinerary} places={places} bookings={bookings} />
        )}
        {activeTab === 'bookings' && <BookingsView bookings={bookings} places={places} coupons={coupons} />}
        {activeTab === 'checklist' && <ChecklistView checklist={checklist} />}
        {activeTab === 'map' && <ExploreMapView places={places} />}
        {activeTab === 'references' && <ReferencesView references={references} />}
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-6 text-center text-xs text-[#57534E]">
        資料最後更新：<span className="font-mono-ticket font-bold">{itinerary.updatedAt.slice(0, 16).replace('T', ' ')}</span>
        {' · '}版次 v{itinerary.version}
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="主要功能導覽（手機版）"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#FFFDF9]/95 backdrop-blur border-t-[2.5px] border-[#1E1B18] px-2 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D94E34] text-white border-2 border-[#1E1B18] shadow-[2px_2px_0_#1E1B18]'
                    : 'text-[#1E1B18]'
                }`}
              >
                {item.icon}
                <span className="mt-0.5">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;

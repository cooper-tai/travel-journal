import React, { useState, useRef } from 'react';
import { MapPin, Train, Plane, Utensils, BedDouble, Sparkles, Clock, ExternalLink, Baby, Star, ShoppingBag } from 'lucide-react';
import type { ItineraryData, PlacesData, BookingsData, Place } from '../types';

interface Props {
  itinerary: ItineraryData;
  places: PlacesData;
  bookings: BookingsData;
}

const slotBadgeStyle: Record<string, { bg: string; label: string; icon: React.ReactNode }> = {
  flight: { bg: 'bg-[#DBEAFE]', label: '航班', icon: <Plane className="w-4 h-4" aria-hidden="true" /> },
  train: { bg: 'bg-[#FEF3C7]', label: '列車', icon: <Train className="w-4 h-4" aria-hidden="true" /> },
  transit: { bg: 'bg-[#E5E7EB]', label: '交通', icon: <Train className="w-4 h-4" aria-hidden="true" /> },
  spot: { bg: 'bg-[#D1FAE5]', label: '景點', icon: <MapPin className="w-4 h-4" aria-hidden="true" /> },
  food: { bg: 'bg-[#FFE4E6]', label: '美食', icon: <Utensils className="w-4 h-4" aria-hidden="true" /> },
  shop: { bg: 'bg-[#FCE7F3]', label: '購物', icon: <ShoppingBag className="w-4 h-4" aria-hidden="true" /> },
  hotel: { bg: 'bg-[#EDE9FE]', label: '住宿', icon: <BedDouble className="w-4 h-4" aria-hidden="true" /> },
  backup: { bg: 'bg-[#FEF9C3]', label: '備選', icon: <Sparkles className="w-4 h-4" aria-hidden="true" /> },
};

const cuisineHintById: Record<string, string> = {
  'p-01-005-f7a84a': '炸豬排',
  'p-01-006-46c1f6': '蕎麥麵・親子丼',
  'p-01-014-3b8b6f': '炸豬排',
  'p-01-018-1e6df7': '日式早餐定食',
  'p-01-019-4b64c6': '咖啡輕食',
  'p-01-020-3ffb50': '早午餐麵包',
  'p-03-018-789632': '拉麵',
  'p-03-023-d54a20': '拉麵',
  'p-04-040-924c82': '燒咖哩',
  'p-04-065-021d71': '美式漢堡',
};

const formatBtnName = (p: Place) => {
  const hint = cuisineHintById[p.id];
  return hint ? `${p.name}（${hint}）` : p.name;
};

export const ItineraryView: React.FC<Props> = ({ itinerary, places, bookings }) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const placeMap = React.useMemo(() => {
    const map = new Map<string, Place>();
    places.places.forEach((p) => map.set(p.id, p));
    return map;
  }, [places]);

  const currentDay = itinerary.days.find((d) => d.day === selectedDay) ?? itinerary.days[0];
  const hotel = bookings.hotels.find((h) => h.id === currentDay.hotelId);
  const hotelPlace = hotel ? placeMap.get(hotel.placeId) : undefined;

  const handleSelectDay = (dayNum: number) => {
    setSelectedDay(dayNum);
    tabRefs.current[dayNum]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  };

  return (
    <section aria-label="每日行程" className="space-y-4">
      {/* Day Selector Tabs */}
      <div
        role="tablist"
        aria-label="選擇行程天數"
        className="flex gap-2 overflow-x-auto no-scrollbar pb-2 pt-1 px-0.5 snap-x"
      >
        {itinerary.days.map((d) => {
          const isSelected = d.day === selectedDay;
          return (
            <button
              key={d.day}
              ref={(el) => { tabRefs.current[d.day] = el; }}
              type="button"
              role="tab"
              id={`day-tab-${d.day}`}
              aria-selected={isSelected}
              onClick={() => handleSelectDay(d.day)}
              className={`snap-start shrink-0 px-3.5 py-2 rounded-xl border-2 border-[#1E1B18] text-left transition-transform cursor-pointer ${
                isSelected
                  ? 'bg-[#D94E34] text-white shadow-[3px_3px_0_#1E1B18] -translate-y-0.5'
                  : 'bg-white text-[#1E1B18] shadow-[2px_2px_0_#1E1B18] hover:bg-[#FFF8EB]'
              }`}
            >
              <div className="font-mono-ticket text-xs font-bold opacity-90">
                D{d.day} · {d.date.slice(5).replace('-', '/')}({d.weekday})
              </div>
              <div className="text-xs font-bold truncate max-w-[110px] mt-0.5">
                {d.baseArea}
              </div>
            </button>
          );
        })}
      </div>

      {/* Day Panel */}
      <div
        role="tabpanel"
        aria-labelledby={`day-tab-${currentDay.day}`}
        className="space-y-4"
      >
        {/* Day Summary Comic Banner */}
        <div className="comic-panel p-4 bg-[#FFFDF9] relative overflow-hidden">
          <div className="manga-halftone absolute inset-0 pointer-events-none" />
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="inline-block px-2.5 py-0.5 text-xs font-bold bg-[#F4B942] border-2 border-[#1E1B18] rounded-full mb-1.5">
                DAY {currentDay.day} · {currentDay.date}（週{currentDay.weekday}）
              </span>
              <h2 className="text-xl font-bold text-[#1E1B18] leading-snug">
                {currentDay.title}
              </h2>
            </div>

            {hotel && (
              <div className="bg-[#EDE9FE] border-2 border-[#1E1B18] rounded-xl px-3 py-1.5 text-xs flex items-center gap-2">
                <BedDouble className="w-4 h-4 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-bold">{hotel.name}</div>
                  {hotelPlace?.mapUrl && (
                    <a
                      href={hotelPlace.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[#2B6CB0] inline-flex items-center gap-1 mt-0.5"
                    >
                      飯店導航 <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Timeline Slots */}
        <ol className="space-y-3 relative before:content-[''] before:absolute before:left-[18px] before:top-4 before:bottom-4 before:w-[2.5px] before:bg-[#1E1B18]/20">
          {currentDay.slots.map((slot, idx) => {
            const style = slotBadgeStyle[slot.type] || slotBadgeStyle.spot;
            const linkedPlace = slot.placeId ? placeMap.get(slot.placeId) : undefined;
            const backupPlaces = (slot.backupPlaceIds ?? [])
              .map((id) => placeMap.get(id))
              .filter((p): p is Place => Boolean(p && p.mapUrl));
            const isKidsFriendly = linkedPlace?.tags.includes('親子友善');
            const isMustEat = linkedPlace?.tags.includes('必吃');

            return (
              <li key={idx} className="relative pl-11">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2 top-3.5 w-6 h-6 rounded-full border-2 border-[#1E1B18] flex items-center justify-center ${style.bg}`}
                >
                  {style.icon}
                </span>

                <div className="comic-panel-sm p-3.5 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-md border border-[#1E1B18] ${style.bg}`}>
                        {style.label}
                      </span>
                      <span className="font-mono-ticket text-xs font-bold text-[#57534E] inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {slot.period} {slot.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      {isMustEat && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#D94E34] text-white border border-[#1E1B18] inline-flex items-center gap-0.5">
                          <Star className="w-3 h-3" aria-hidden="true" /> 必吃
                        </span>
                      )}
                      {isKidsFriendly && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#2D6A4F] text-white border border-[#1E1B18] inline-flex items-center gap-0.5">
                          <Baby className="w-3 h-3" aria-hidden="true" /> 親子友善
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#1E1B18]">{slot.title}</h3>

                  {(slot.notes || linkedPlace?.notes) && (
                    <p className="text-sm text-[#57534E] mt-1.5 whitespace-pre-line leading-relaxed">
                      {slot.notes}
                      {slot.notes && linkedPlace?.notes ? '\n' : ''}
                      {linkedPlace?.notes ? `📍 ${linkedPlace.notes}` : ''}
                    </p>
                  )}

                  {(linkedPlace?.mapUrl || backupPlaces.length > 0) && (
                    <div className="mt-2.5 pt-2 border-t border-dashed border-[#1E1B18]/15 flex flex-wrap justify-end gap-2">
                      {backupPlaces.map((bp) => (
                        <a
                          key={bp.id}
                          href={bp.mapUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="comic-btn px-3 py-1.5 bg-[#FFF8EB] hover:bg-[#F4B942]/30 text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                          備選：{formatBtnName(bp)}
                        </a>
                      ))}
                      {linkedPlace?.mapUrl && (
                        <a
                          href={linkedPlace.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="comic-btn px-3 py-1.5 bg-[#FAF7F2] hover:bg-[#F4B942]/30 text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#D94E34]" aria-hidden="true" />
                          {backupPlaces.length > 0 ? `首選：${formatBtnName(linkedPlace)}` : '開啟 Google Maps'}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

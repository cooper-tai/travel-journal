import React, { useState, useMemo, useEffect, useRef } from 'react';
import L from 'leaflet';
import { Search, MapPin, Baby, Star, ExternalLink, LocateFixed } from 'lucide-react';
import type { PlacesData, Place } from '../types';

interface Props {
  places: PlacesData;
}

export const ExploreMapView: React.FC<Props> = ({ places }) => {
  const [regionFilter, setRegionFilter] = useState<string>('全部');
  const [categoryFilter, setCategoryFilter] = useState<string>('全部');
  const [tagFilter, setTagFilter] = useState<string>('全部');
  const [query, setQuery] = useState<string>('');
  const [activePlace, setActivePlace] = useState<Place | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [sortByDistance, setSortByDistance] = useState<boolean>(true);
  const [locating, setLocating] = useState<boolean>(false);
  const [locError, setLocError] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userLayerRef = useRef<L.LayerGroup | null>(null);
  const lastFilterKeyRef = useRef<string>('');

  const categories = useMemo(
    () => ['全部', ...Array.from(new Set(places.places.map((p) => p.category)))],
    [places]
  );

  const getDistanceMeters = (lat: number | null, lng: number | null): number | null => {
    if (!userLocation || lat == null || lng == null) return null;
    const toRad = (v: number) => (v * Math.PI) / 180;
    const R = 6371000;
    const dLat = toRad(lat - userLocation.lat);
    const dLng = toRad(lng - userLocation.lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(userLocation.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const formatDistance = (lat: number | null, lng: number | null) => {
    const meters = getDistanceMeters(lat, lng);
    if (meters == null) return null;
    return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`;
  };

  const filteredPlaces = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = places.places.filter((p) => {
      if (regionFilter !== '全部' && p.regionGroup !== regionFilter) return false;
      if (categoryFilter !== '全部' && p.category !== categoryFilter) return false;
      if (tagFilter !== '全部' && !p.tags.includes(tagFilter)) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.notes.toLowerCase().includes(q)) return false;
      return true;
    });

    if (userLocation && sortByDistance) {
      return [...list].sort((a, b) => {
        const da = getDistanceMeters(a.lat, a.lng);
        const db = getDistanceMeters(b.lat, b.lng);
        if (da == null && db == null) return 0;
        if (da == null) return 1;
        if (db == null) return -1;
        return da - db;
      });
    }
    return list;
  }, [places, regionFilter, categoryFilter, tagFilter, query, userLocation, sortByDistance]);

  // Init Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;
    const map = L.map(mapContainerRef.current).setView([33.3, 130.55], 9);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    const layer = L.layerGroup().addTo(map);
    const uLayer = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layer;
    userLayerRef.current = uLayer;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      userLayerRef.current = null;
    };
  }, []);

  // Update markers when filteredPlaces changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const bounds: [number, number][] = [];

    filteredPlaces.forEach((p) => {
      if (p.lat == null || p.lng == null) return;
      bounds.push([p.lat, p.lng]);

      const color =
        p.category === '飯店'
          ? '#7C3AED'
          : p.category === '餐廳'
          ? '#D94E34'
          : p.category === '購物'
          ? '#2563EB'
          : p.category === '觀光'
          ? '#2D6A4F'
          : '#57534E';

      const marker = L.circleMarker([p.lat, p.lng], {
        radius: 8,
        fillColor: color,
        color: '#1E1B18',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      });

      marker.bindPopup(
        `<div style="font-family:'Noto Sans TC',sans-serif;min-width:160px">
          <div style="font-weight:700;font-size:14px;margin-bottom:4px">${p.name}</div>
          <div style="font-size:12px;color:#57534E;margin-bottom:6px">${p.category} · ${p.regionGroup}</div>
          ${p.mapUrl ? `<a href="${p.mapUrl}" target="_blank" rel="noopener noreferrer" style="color:#D94E34;font-weight:700;font-size:12px">在 Google Maps 開啟 →</a>` : ''}
        </div>`
      );
      marker.on('click', () => setActivePlace(p));
      marker.addTo(layer);
    });

    const filterKey = `${regionFilter}|${categoryFilter}|${tagFilter}|${query}`;
    if (bounds.length > 0 && lastFilterKeyRef.current !== filterKey) {
      lastFilterKeyRef.current = filterKey;
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 14 });
    }
  }, [filteredPlaces, regionFilter, categoryFilter, tagFilter, query]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setLocError('此瀏覽器不支援定位功能');
      return;
    }
    setLocating(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(coords);
        setLocating(false);

        const map = mapInstanceRef.current;
        const uLayer = userLayerRef.current;
        if (map && uLayer) {
          uLayer.clearLayers();
          L.circle([coords.lat, coords.lng], {
            radius: Math.min(pos.coords.accuracy || 60, 300),
            color: '#2563EB',
            fillColor: '#60A5FA',
            fillOpacity: 0.2,
            weight: 1.5,
          }).addTo(uLayer);
          L.circleMarker([coords.lat, coords.lng], {
            radius: 9,
            fillColor: '#2563EB',
            color: '#FFFFFF',
            weight: 3,
            fillOpacity: 1,
          })
            .bindPopup('<strong>你目前的位置</strong>')
            .addTo(uLayer)
            .openPopup();
          map.setView([coords.lat, coords.lng], 15, { animate: true });
        }
      },
      (err) => {
        setLocating(false);
        setLocError(
          err.code === err.PERMISSION_DENIED
            ? '請允許瀏覽器存取位置權限'
            : '暫時無法取得目前位置'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const focusPlaceOnMap = (p: Place) => {
    setActivePlace(p);
    if (mapInstanceRef.current && p.lat != null && p.lng != null) {
      mapInstanceRef.current.setView([p.lat, p.lng], 15, { animate: true });
    }
  };

  return (
    <section aria-label="口袋名單與互動地圖" className="space-y-4">
      {/* Search & Filters */}
      <div className="comic-panel p-3.5 bg-white space-y-3">
        <div className="relative">
          <label htmlFor="place-search" className="sr-only">搜尋景點或餐廳</label>
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#57534E]" aria-hidden="true" />
          <input
            id="place-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋店名、拉麵、燒咖哩、藥妝..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAF7F2] border-2 border-[#1E1B18] rounded-xl"
          />
        </div>

        {/* Region Filter */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {['全部', ...places.regionGroups.map((g) => g.title)].map((rg) => (
            <button
              key={rg}
              type="button"
              onClick={() => setRegionFilter(rg)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold border-2 border-[#1E1B18] cursor-pointer ${
                regionFilter === rg ? 'bg-[#1E1B18] text-white' : 'bg-[#FAF7F2] text-[#1E1B18]'
              }`}
            >
              {rg}
            </button>
          ))}
        </div>

        {/* Category & Tag Filters */}
        <div className="flex flex-wrap gap-1.5 items-center justify-between">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold border border-[#1E1B18] cursor-pointer ${
                  categoryFilter === cat ? 'bg-[#F4B942] text-[#1E1B18]' : 'bg-white text-[#57534E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-1.5">
            {['全部', '必吃', '親子友善', '備選'].map((tg) => (
              <button
                key={tg}
                type="button"
                onClick={() => setTagFilter(tg)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold border border-[#1E1B18] cursor-pointer ${
                  tagFilter === tg ? 'bg-[#D94E34] text-white' : 'bg-white text-[#1E1B18]'
                }`}
              >
                {tg === '全部' ? '所有標籤' : tg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map + List Grid */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7 comic-panel overflow-hidden h-[320px] lg:h-[520px] relative">
          <div ref={mapContainerRef} className="w-full h-full" />
          <button
            type="button"
            onClick={handleLocateMe}
            disabled={locating}
            className="comic-btn absolute top-2.5 right-2.5 z-[400] px-3 py-1.5 bg-white hover:bg-[#FFF8EB] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LocateFixed className={`w-4 h-4 text-[#2563EB] ${locating ? 'animate-pulse' : ''}`} aria-hidden="true" />
            {locating ? '定位中…' : userLocation ? '重新定位' : '定位目前位置'}
          </button>
          {locError && (
            <div className="absolute top-14 right-2.5 z-[400] bg-[#FFE4E6] border-2 border-[#1E1B18] rounded-lg px-2.5 py-1 text-xs font-bold text-[#D94E34]">
              {locError}
            </div>
          )}
          <div className="absolute bottom-2 left-2 z-[400] bg-white/95 border-2 border-[#1E1B18] rounded-lg px-2.5 py-1 text-xs font-bold">
            顯示 {filteredPlaces.length} / {places.places.length} 筆地點
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
          {userLocation && (
            <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#DBEAFE] border-2 border-[#1E1B18] rounded-xl text-xs font-bold">
              <span>{sortByDistance ? '已依距離由近到遠排序' : '目前為預設清單順序'}</span>
              <button
                type="button"
                onClick={() => setSortByDistance((v) => !v)}
                className="px-2.5 py-1 bg-white border border-[#1E1B18] rounded-lg cursor-pointer"
              >
                {sortByDistance ? '切回預設' : '依距離排序'}
              </button>
            </div>
          )}
          {filteredPlaces.map((p) => {
            const isActive = activePlace?.id === p.id;
            return (
              <div
                key={p.id}
                className={`comic-panel-sm p-3 transition-colors ${
                  isActive ? 'bg-[#FFF8EB]' : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => focusPlaceOnMap(p)}
                    className="text-left flex-1 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#1E1B18]">
                        {p.category}
                      </span>
                      <span className="text-xs text-[#57534E]">{p.regionGroup}</span>
                      {p.tags.includes('必吃') && (
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded-full bg-[#D94E34] text-white inline-flex items-center gap-0.5">
                          <Star className="w-2.5 h-2.5" aria-hidden="true" /> 必吃
                        </span>
                      )}
                      {p.tags.includes('親子友善') && (
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded-full bg-[#2D6A4F] text-white inline-flex items-center gap-0.5">
                          <Baby className="w-2.5 h-2.5" aria-hidden="true" /> 親子
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-[#1E1B18]">{p.name}</h3>
                    {formatDistance(p.lat, p.lng) && (
                      <div className="text-xs font-bold text-[#2563EB] mt-0.5">
                        距離目前位置約 {formatDistance(p.lat, p.lng)}
                      </div>
                    )}
                    {p.notes && (
                      <p className="text-xs text-[#57534E] mt-1 line-clamp-2">{p.notes}</p>
                    )}
                  </button>

                  {p.mapUrl && (
                    <a
                      href={p.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`在 Google Maps 開啟 ${p.name}`}
                      className="comic-btn shrink-0 p-2 bg-[#FAF7F2] hover:bg-[#F4B942]/30"
                    >
                      <ExternalLink className="w-4 h-4 text-[#D94E34]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
          {filteredPlaces.length === 0 && (
            <div className="comic-panel-sm p-6 text-center text-sm text-[#57534E] bg-white">
              <MapPin className="w-6 h-6 mx-auto mb-2 opacity-50" aria-hidden="true" />
              沒有符合條件的地點，試著放寬篩選條件看看！
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

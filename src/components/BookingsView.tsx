import React, { useState, useRef } from 'react';
import { Plane, Train, BedDouble, Copy, Check, ExternalLink, Tag, X, Maximize2, Receipt } from 'lucide-react';
import type { BookingsData, PlacesData, CouponsData, CouponItem } from '../types';
import { TaxFreeGuide } from './TaxFreeGuide';

type SubTab = 'bookings' | 'coupons' | 'taxfree';

interface Props {
  bookings: BookingsData;
  places: PlacesData;
  coupons: CouponsData;
}

export const BookingsView: React.FC<Props> = ({ bookings, places, coupons }) => {
  const [subTab, setSubTab] = useState<SubTab>('bookings');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [couponCat, setCouponCat] = useState<string>('全部');
  const [activeCoupon, setActiveCoupon] = useState<CouponItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openCouponModal = (c: CouponItem) => {
    setActiveCoupon(c);
    dialogRef.current?.showModal();
  };

  const closeCouponModal = () => {
    dialogRef.current?.close();
    setActiveCoupon(null);
  };

  const filteredCoupons =
    couponCat === '全部'
      ? coupons.coupons
      : coupons.coupons.filter((c) => c.category === couponCat);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section aria-label="票券與優惠" className="space-y-5">
      {/* Sub-tabs */}
      <div
        role="tablist"
        aria-label="票券與優惠分類"
        className="flex gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        <button
          type="button"
          role="tab"
          id="subtab-bookings"
          aria-selected={subTab === 'bookings'}
          onClick={() => setSubTab('bookings')}
          className={`comic-btn shrink-0 px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
            subTab === 'bookings' ? 'bg-[#1E1B18] text-white' : 'bg-white text-[#1E1B18]'
          }`}
        >
          <Plane className="w-4 h-4" aria-hidden="true" />
          交通住宿
        </button>
        <button
          type="button"
          role="tab"
          id="subtab-coupons"
          aria-selected={subTab === 'coupons'}
          onClick={() => setSubTab('coupons')}
          className={`comic-btn shrink-0 px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
            subTab === 'coupons' ? 'bg-[#D94E34] text-white' : 'bg-white text-[#1E1B18]'
          }`}
        >
          <Tag className="w-4 h-4" aria-hidden="true" />
          優惠券（{coupons.coupons.length}）
        </button>
        <button
          type="button"
          role="tab"
          id="subtab-taxfree"
          aria-selected={subTab === 'taxfree'}
          onClick={() => setSubTab('taxfree')}
          className={`comic-btn shrink-0 px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
            subTab === 'taxfree' ? 'bg-[#2D6A4F] text-white' : 'bg-white text-[#1E1B18]'
          }`}
        >
          <Receipt className="w-4 h-4" aria-hidden="true" />
          退稅指南
        </button>
      </div>

      {/* Sub-panel: Bookings */}
      {subTab === 'bookings' && (
        <div role="tabpanel" aria-labelledby="subtab-bookings" className="space-y-6">
          {/* Flights */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#DBEAFE] border-2 border-[#1E1B18] flex items-center justify-center">
            <Plane className="w-4 h-4" aria-hidden="true" />
          </span>
          機票訂位記錄（{bookings.travelers.adults}大{bookings.travelers.children}小）
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          {bookings.flights.map((f) => (
            <div key={f.id} className="comic-panel p-4 bg-white">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#DBEAFE] border-2 border-[#1E1B18]">
                  {f.direction === 'outbound' ? '去程' : '回程'} · {f.date}
                </span>
                <span className="font-mono-ticket text-sm font-bold text-[#D94E34]">
                  {f.flightNumber}（{f.cabin}）
                </span>
              </div>

              <div className="flex items-center justify-between my-3 px-2">
                <div>
                  <div className="font-mono-ticket text-2xl font-bold">{f.departure.airport}</div>
                  <div className="text-xs text-[#57534E]">{f.departure.city}</div>
                  <div className="font-mono-ticket text-base font-bold mt-0.5">{f.departure.time}</div>
                </div>
                <div className="flex-1 px-3 text-center">
                  <div className="border-t-2 border-dashed border-[#1E1B18]/40 relative">
                    <Plane className="w-4 h-4 mx-auto -mt-2.5 bg-white px-0.5 text-[#1E1B18]" aria-hidden="true" />
                  </div>
                  <div className="text-[11px] text-[#57534E] mt-1">{f.airline}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono-ticket text-2xl font-bold">{f.arrival.airport}</div>
                  <div className="text-xs text-[#57534E]">{f.arrival.city}</div>
                  <div className="font-mono-ticket text-base font-bold mt-0.5">{f.arrival.time}</div>
                </div>
              </div>

              {(f.pnr || f.ticketNumber) && (
                <div className="ticket-divider pt-3 mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    {f.pnr && (
                      <>
                        訂位代號：<span className="font-mono-ticket font-bold text-sm">{f.pnr}</span>
                      </>
                    )}
                    {f.pnr && f.ticketNumber && <span className="mx-2 text-[#57534E]">|</span>}
                    {f.ticketNumber && (
                      <>
                        機票：<span className="font-mono-ticket font-bold">{f.ticketNumber}</span>
                      </>
                    )}
                  </div>
                  {f.pnr && (
                    <button
                      type="button"
                      onClick={() => copyText(f.id, f.pnr)}
                      className="comic-btn px-2.5 py-1 bg-[#FAF7F2] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === f.id ? <Check className="w-3.5 h-3.5 text-[#2D6A4F]" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === f.id ? '已複製' : '複製代號'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Aso Boy Train */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#FEF3C7] border-2 border-[#1E1B18] flex items-center justify-center">
            <Train className="w-4 h-4" aria-hidden="true" />
          </span>
          JR 九州特急・阿蘇男孩號
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          {bookings.trains.map((t) => (
            <div key={t.id} className="comic-panel p-4 bg-[#FFFDF9]">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F4B942] border-2 border-[#1E1B18]">
                  {t.direction === 'outbound' ? '去程' : '回程'} · {t.date}
                </span>
                <span className="text-xs font-bold text-[#2D6A4F]">{t.seatClass}</span>
              </div>

              <h3 className="text-base font-bold mb-2">{t.trainName}</h3>

              <div className="flex items-center justify-between bg-[#FAF7F2] border-2 border-[#1E1B18] rounded-xl p-3 mb-3">
                <div>
                  <div className="text-xs text-[#57534E]">出發</div>
                  <div className="text-lg font-bold">{t.departure.station}</div>
                  <div className="font-mono-ticket text-base font-bold text-[#D94E34]">{t.departure.time}</div>
                </div>
                <div className="text-xl font-bold text-[#57534E]">→</div>
                <div className="text-right">
                  <div className="text-xs text-[#57534E]">抵達</div>
                  <div className="text-lg font-bold">{t.arrival.station}</div>
                  <div className="font-mono-ticket text-base font-bold text-[#2D6A4F]">{t.arrival.time}</div>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#57534E]">指定席座位</span>
                  <span className="font-mono-ticket font-bold text-sm bg-[#FEF3C7] px-2 rounded border border-[#1E1B18]">
                    {t.seats}
                  </span>
                </div>
                {t.reservationNumber && (
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[#57534E]">預約番號：<strong className="font-mono-ticket text-[#1E1B18]">{t.reservationNumber}</strong></span>
                    <button
                      type="button"
                      onClick={() => copyText(t.id, t.reservationNumber)}
                      className="comic-btn px-2.5 py-1 bg-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === t.id ? <Check className="w-3.5 h-3.5 text-[#2D6A4F]" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === t.id ? '已複製' : '複製番號'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hotels */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#EDE9FE] border-2 border-[#1E1B18] flex items-center justify-center">
            <BedDouble className="w-4 h-4" aria-hidden="true" />
          </span>
          住宿飯店（共 8 晚）
        </h2>

        <div className="grid gap-3 md:grid-cols-3">
          {bookings.hotels.map((h) => {
            const p = places.places.find((x) => x.id === h.placeId);
            return (
              <div key={h.id} className="comic-panel-sm p-4 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#EDE9FE] border border-[#1E1B18]">
                      {h.area}
                    </span>
                    <span className="font-mono-ticket text-xs font-bold text-[#D94E34]">{h.nights} 晚</span>
                  </div>
                  <h3 className="text-base font-bold leading-snug">{h.name}</h3>
                  <p className="font-mono-ticket text-xs text-[#57534E] mt-1">
                    {h.checkIn} ~ {h.checkOut}
                  </p>
                </div>

                {p?.mapUrl && (
                  <a
                    href={p.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-btn mt-3 px-3 py-1.5 bg-[#FAF7F2] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    在 Google Maps 開啟 <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
        </div>
      )}

      {/* Sub-panel: Tax-Free Guide */}
      {subTab === 'taxfree' && (
        <div role="tabpanel" aria-labelledby="subtab-taxfree">
          <TaxFreeGuide />
        </div>
      )}

      {/* Sub-panel: Coupons */}
      {subTab === 'coupons' && (
        <div role="tabpanel" aria-labelledby="subtab-coupons">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#FFE4E6] border-2 border-[#1E1B18] flex items-center justify-center">
              <Tag className="w-4 h-4" aria-hidden="true" />
            </span>
            購物免稅優惠券（{coupons.coupons.length} 張）
          </h2>
          {coupons.sourceUrl && (
            <a
              href={coupons.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn px-3 py-1.5 bg-white hover:bg-[#FFF8EB] text-xs font-bold inline-flex items-center gap-1.5"
            >
              備用優惠券資料夾（Google Drive）
              <ExternalLink className="w-3.5 h-3.5 text-[#D94E34]" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-2">
          {['全部', ...coupons.categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCouponCat(cat)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold border-2 border-[#1E1B18] cursor-pointer ${
                couponCat === cat ? 'bg-[#1E1B18] text-white' : 'bg-white text-[#1E1B18]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCoupons.map((c) => (
            <div key={c.id} className="comic-panel-sm p-3.5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#F4B942]/60 border border-[#1E1B18]">
                    {c.category}
                  </span>
                  <span className="font-mono-ticket text-xs text-[#57534E]">
                    ~{c.validUntil}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1E1B18]">{c.store}</h3>
                <div className="text-xs font-bold text-[#D94E34] mt-0.5">{c.discount}</div>
                <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">{c.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => openCouponModal(c)}
                className="comic-btn mt-3 px-3 py-2 bg-[#FFF8EB] hover:bg-[#F4B942]/35 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#D94E34]" aria-hidden="true" />
                點開條碼大圖
              </button>
            </div>
          ))}
        </div>
        </div>
      )}

      {/* Native Accessible Dialog for Full-Screen Barcode */}
      <dialog
        ref={dialogRef}
        aria-labelledby="coupon-modal-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeCouponModal();
        }}
        className="m-auto max-w-lg w-[94vw] max-h-[92vh] rounded-2xl border-[3px] border-[#1E1B18] bg-white p-0 shadow-[6px_6px_0_#1E1B18] backdrop:bg-black/60"
      >
        {activeCoupon && (
          <div className="flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between gap-2 p-3.5 border-b-2 border-[#1E1B18] bg-[#FAF7F2]">
              <div>
                <h3 id="coupon-modal-title" className="text-base font-bold text-[#1E1B18]">
                  {activeCoupon.store}
                </h3>
                <div className="text-xs font-bold text-[#D94E34]">
                  {activeCoupon.discount}（效期：{activeCoupon.validUntil}）
                </div>
              </div>
              <button
                type="button"
                onClick={closeCouponModal}
                aria-label="關閉優惠券"
                className="comic-btn p-2 bg-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-3 overflow-y-auto bg-white text-center">
              <img
                src={activeCoupon.imagePath}
                alt={`${activeCoupon.store} 優惠券條碼`}
                className="w-full h-auto rounded-lg border border-[#1E1B18]/20"
              />
              {activeCoupon.notes && (
                <p className="text-xs text-[#57534E] text-left mt-2.5 bg-[#FAF7F2] p-2.5 rounded-lg border border-[#1E1B18]/20">
                  {activeCoupon.notes}
                </p>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

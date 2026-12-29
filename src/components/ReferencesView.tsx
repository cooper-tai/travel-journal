import React, { useState, useMemo } from 'react';
import { ExternalLink, BookOpen, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { ReferencesData } from '../types';

interface Props {
  references: ReferencesData;
}

export const ReferencesView: React.FC<Props> = ({ references }) => {
  const [catFilter, setCatFilter] = useState<string>('全部');

  const filtered = useMemo(() => {
    if (catFilter === '全部') return references.references;
    return references.references.filter((r) => r.category === catFilter);
  }, [references, catFilter]);

  return (
    <section aria-label="靈感參考庫" className="space-y-4">
      <div className="comic-panel p-4 bg-[#FFFDF9] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#D94E34]" aria-hidden="true" />
            {references.sourceTitle}（已剖析收錄）
          </h2>
          <p className="text-xs text-[#57534E] mt-1">{references.dedupeNote}</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {['全部', ...references.categories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCatFilter(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border-2 border-[#1E1B18] cursor-pointer ${
              catFilter === cat ? 'bg-[#1E1B18] text-white' : 'bg-white text-[#1E1B18]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.id} className="comic-panel-sm p-4 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#F4B942]/60 border border-[#1E1B18]">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono-ticket uppercase px-1.5 py-0.5 rounded bg-[#FAF7F2] border border-[#1E1B18]/40">
                    {item.platform}
                  </span>
                  {item.region && (
                    <span className="text-xs text-[#57534E]">{item.region}</span>
                  )}
                </div>

                {item.parseStatus === 'parsed' ? (
                  <span className="text-xs font-bold text-[#2D6A4F] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> 已剖析
                  </span>
                ) : (
                  <span className="text-xs font-bold text-[#D94E34] inline-flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" /> 失效
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-[#1E1B18]">{item.title}</h3>
              {item.author && (
                <div className="text-xs text-[#57534E] mt-0.5">來源：{item.author}</div>
              )}
              <p className="text-sm text-[#1E1B18]/85 mt-2 leading-relaxed">{item.summary}</p>

              {item.extractedPlaces.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.extractedPlaces.slice(0, 8).map((ep, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#1E1B18]/40 font-medium"
                    >
                      {ep.name}
                    </span>
                  ))}
                  {item.extractedPlaces.length > 8 && (
                    <span className="text-xs px-2 py-0.5 text-[#57534E]">
                      +{item.extractedPlaces.length - 8} 間
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-3 pt-2.5 border-t border-dashed border-[#1E1B18]/15 flex justify-end">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn px-3 py-1 bg-[#FAF7F2] text-xs font-bold inline-flex items-center gap-1.5"
              >
                開啟原貼文 <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

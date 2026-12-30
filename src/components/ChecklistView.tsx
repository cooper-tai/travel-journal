import React, { useState, useEffect } from 'react';
import { ClipboardCheck, RotateCcw } from 'lucide-react';
import type { ChecklistData } from '../types';

interface Props {
  checklist: ChecklistData;
}

const STORAGE_KEY = 'travel-journal-checklist-v1';

export const ChecklistView: React.FC<Props> = ({ checklist }) => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  const totalCount = checklist.groups.reduce((sum, g) => sum + g.items.length, 0);
  const doneCount = checklist.groups.reduce(
    (sum, g) => sum + g.items.filter((i) => checked[i.id]).length,
    0
  );
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const toggleItem = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAll = () => {
    setChecked({});
  };

  return (
    <section aria-label="行前準備清單" className="space-y-4">
      {/* Progress Header */}
      <div className="comic-panel p-4 bg-[#FFFDF9] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#D1FAE5] border-2 border-[#1E1B18] flex items-center justify-center">
              <ClipboardCheck className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
            </span>
            行前準備清單（自動儲存於本機）
          </h2>

          <div className="flex items-center gap-2">
            <span className="font-mono-ticket text-xs font-bold px-2.5 py-1 rounded-full bg-[#F4B942] border-2 border-[#1E1B18]">
              {doneCount} / {totalCount} ({pct}%)
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="comic-btn px-2.5 py-1 bg-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                重設
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-3 bg-[#FAF7F2] border-2 border-[#1E1B18] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="行前準備完成進度"
        >
          <div
            className="h-full bg-[#2D6A4F] transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Groups */}
      <div className="grid gap-4 md:grid-cols-2">
        {checklist.groups.map((grp) => {
          const grpDone = grp.items.filter((i) => checked[i.id]).length;
          return (
            <div key={grp.id} className="comic-panel-sm p-4 bg-white">
              <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-dashed border-[#1E1B18]/15">
                <h3 className="text-base font-bold text-[#1E1B18]">{grp.title}</h3>
                <span className="font-mono-ticket text-xs font-bold text-[#57534E]">
                  {grpDone}/{grp.items.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {grp.items.map((item) => {
                  const isDone = Boolean(checked[item.id]);
                  return (
                    <label
                      key={item.id}
                      htmlFor={item.id}
                      className={`flex items-start gap-3 p-2.5 rounded-xl border-2 cursor-pointer transition-colors ${
                        isDone
                          ? 'bg-[#ECFDF5] border-[#2D6A4F]/60'
                          : 'bg-[#FAF7F2] border-[#1E1B18]/25 hover:border-[#1E1B18]'
                      }`}
                    >
                      <input
                        id={item.id}
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleItem(item.id)}
                        className="mt-0.5 w-5 h-5 accent-[#2D6A4F] shrink-0 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-sm font-bold ${
                            isDone ? 'line-through text-[#57534E]' : 'text-[#1E1B18]'
                          }`}
                        >
                          {item.label}
                        </div>
                        {item.note && (
                          <div className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                            {item.note}
                          </div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

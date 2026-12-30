import React from 'react';
import { Receipt, Building2, Tag, CheckCircle2, AlertTriangle } from 'lucide-react';

const zeroFeeStores = [
  '唐吉訶德',
  'Bic Camera',
  'Sundrug 尚都樂客',
  '鶴羽藥妝',
  '札幌藥妝',
  'SUGI 杉藥局',
  '大國藥妝',
  '山田電機 LABI',
  '多慶屋',
];

const steps = [
  {
    num: 'STEP 1｜商店結帳',
    badgeClass: 'bg-[#D94E34] text-white',
    title: '出示護照・收據留好',
    body: (
      <>
        未稅滿 <strong>¥5,000</strong> 出示護照辦退稅（任何付款方式皆可）。若屬 J-TaxRefund / Global Blue 可略過掃碼不註冊；<strong>紙本收據務必留好</strong>，且出境前不可先拆封使用。
      </>
    ),
  },
  {
    num: 'STEP 2｜機場託運前',
    badgeClass: 'bg-[#D94E34] text-white',
    title: '機台或 VJW 判青紅燈',
    body: (
      <>
        <strong>務必先完成再託運</strong>：
        <br />• <strong>實體機台</strong>：找 TAX REFUND 掃護照。
        <br />• <strong>免排隊 VJW</strong>：連機場專用 Wi-Fi（
        <code className="font-mono-ticket text-xs bg-white px-1 rounded border border-[#1E1B18]/30">
          Customs_WiFi_For_TaxRefund
        </code>
        ）登入 VJW 線上判定！
        <br />🟢 <strong>綠燈</strong>：免檢查直接下一步。🔴 <strong>紅燈</strong>：須排海關人工查驗。
      </>
    ),
  },
  {
    num: 'STEP 3｜託運 & 過海關',
    badgeClass: 'bg-[#2B6CB0] text-white',
    title: '託運行李・安檢・證照查驗',
    body: (
      <>
        確認 🟢 綠燈（或 🔴 紅燈完成人工查驗實物；若趕飛機亦可直接告知海關「放棄退稅」）後，才去航空公司櫃檯<strong>託運行李</strong>，接著依序過隨身安檢與出境證照查驗進入管制區。
      </>
    ),
  },
  {
    num: 'STEP 4｜管制區內',
    badgeClass: 'bg-[#2D6A4F] text-white',
    title: 'Cash JAPAN 領日圓現金',
    body: (
      <>
        進入管制區後，找 <strong>TAX REFUND（Cash JAPAN）</strong> 機台掃描護照，直接領取日圓現金，剛好在機場免稅店買伴手禮花掉！
      </>
    ),
  },
];

export const TaxFreeGuide: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#FEF3C7] border-2 border-[#1E1B18] flex items-center justify-center">
            <Receipt className="w-4 h-4" aria-hidden="true" />
          </span>
          2026/11 日本新制退稅懶人指南（福岡機場 FUK）
        </h2>
        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#2D6A4F] text-white border-2 border-[#1E1B18]">
          佛系免註冊・領現金
        </span>
      </div>

      {/* 1. 購物先看：退稅系統 & 免手續費店家 */}
      <div className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-7 comic-panel-sm p-4 bg-white space-y-2.5">
          <h3 className="text-base font-bold flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-[#D94E34]" aria-hidden="true" />
            購物先看：退稅系統支援度（福岡機場）
          </h3>

          <div className="rounded-xl border-2 border-[#1E1B18] bg-[#ECFDF5] p-3">
            <div className="text-sm font-bold text-[#2D6A4F] flex items-center gap-1.5 mb-1">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              免註冊直接領現金（市佔最高）
            </div>
            <p className="text-xs leading-relaxed text-[#1E1B18]">
              <strong>J-TaxRefund</strong>、<strong>Global Blue（環球藍聯）</strong>
              <br />
              福岡機場管制區內 <strong>Cash JAPAN</strong> 機台皆支援，不用先上網綁信用卡安全碼。
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E1B18] bg-[#FFF8EB] p-3">
            <div className="text-sm font-bold text-[#B45309] flex items-center gap-1.5 mb-1">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              需先註冊／掃專屬碼才能退
            </div>
            <ul className="text-xs leading-relaxed text-[#1E1B18] space-y-1">
              <li>
                • <strong>JPrefund</strong>：須註冊掃專屬 QR Code 並<strong>選機場領現</strong>。
              </li>
              <li>
                • <strong>Global Tax Free</strong>（AEON / PARCO 常用）：須先<strong>註冊選退現金</strong>。
              </li>
              <li>
                • <strong>PIE VAT</strong>：無現金選項，須下載 APP 綁信用卡。
              </li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-5 comic-panel-sm p-4 bg-white flex flex-col justify-between gap-3">
          <div>
            <h3 className="text-base font-bold flex items-center gap-1.5 mb-1.5">
              <Tag className="w-4 h-4 text-[#D94E34]" aria-hidden="true" />
              免退稅手續費 9 大店家
            </h3>
            <p className="text-xs text-[#57534E] mb-2">
              以下店家本身吸收退稅手續費（主要為 J-TaxRefund，SUGI 為 Global Blue）：
            </p>
            <div className="flex flex-wrap gap-1.5">
              {zeroFeeStores.map((s) => (
                <span
                  key={s}
                  className="text-xs font-bold px-2 py-0.5 rounded-lg bg-[#FFF8EB] border-2 border-[#1E1B18]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border-2 border-[#1E1B18] bg-[#FEF3C7] p-3 text-xs leading-relaxed">
            <div className="font-bold mb-1">💴 福岡機場 Cash JAPAN 領現手續費</div>
            <ul className="space-y-1">
              <li>
                • <strong>每筆獨立計算</strong>：應退稅額的 <strong>10%</strong>（最低 ¥100、最高 ¥500，尾數以 ¥50 進位/捨去）。
              </li>
              <li>
                • <strong>聰明買法</strong>：單筆湊滿退稅額 ¥5,000 以上，手續費封頂只扣 ¥500 最划算！
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 2. 完整 4 步驟流程 */}
      <div className="comic-panel p-4 bg-white">
        <h3 className="text-base font-bold mb-3">📌 購物到出境・完整 4 步驟流程</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {steps.map((st) => (
            <div key={st.num} className="comic-panel-sm p-3.5 bg-[#FAF7F2]">
              <span
                className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-lg border-2 border-[#1E1B18] mb-1.5 ${st.badgeClass}`}
              >
                {st.num}
              </span>
              <h4 className="text-base font-bold text-[#1E1B18] mb-1">{st.title}</h4>
              <p className="text-xs leading-relaxed text-[#1E1B18]/85">{st.body}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#57534E] text-right mt-3">
          資料整理自：林氏璧《日本退稅真懶人包 佛系退稅法》（2026.12 更新）
        </p>
      </div>
    </div>
  );
};

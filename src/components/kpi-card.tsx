"use client";

import type { Kpi } from "@/lib/simulate";
import { fmtMan } from "@/lib/format";

interface KpiCardProps {
  label: string;
  kpi: Kpi;
  color: string;
}

export function KpiCard({ label, kpi, color }: KpiCardProps) {
  return (
    <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
      <div className="flex items-center gap-2 mb-3">
        <span
          className="inline-block w-2.5 h-2.5 rounded-sm"
          style={{ background: color }}
        />
        <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-medium">
          {label}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="text-stone-500 mb-0.5">最終資産</div>
          <div
            className={`text-xl font-mono tabular-nums ${kpi.endAssets < 0 ? "text-red-700" : "text-stone-900"}`}
          >
            {fmtMan(kpi.endAssets)}
            <span className="text-xs text-stone-500 ml-0.5">円</span>
          </div>
        </div>
        <div>
          <div className="text-stone-500 mb-0.5">退職時資産</div>
          <div className="text-xl font-mono tabular-nums text-stone-900">
            {fmtMan(kpi.retireAssets)}
            <span className="text-xs text-stone-500 ml-0.5">円</span>
          </div>
        </div>
        <div>
          <div className="text-stone-500 mb-0.5">最低資産</div>
          <div
            className={`text-base font-mono tabular-nums ${kpi.minAssets < 0 ? "text-red-700" : "text-stone-800"}`}
          >
            {fmtMan(kpi.minAssets)}
            <span className="text-xs text-stone-500 ml-0.5">
              円 ({kpi.minAge}歳)
            </span>
          </div>
        </div>
        <div>
          <div className="text-stone-500 mb-0.5">破綻年齢</div>
          <div
            className={`text-base font-mono tabular-nums ${kpi.bustAge ? "text-red-700" : "text-stone-400"}`}
          >
            {kpi.bustAge ? `${kpi.bustAge}歳` : "なし"}
          </div>
        </div>
      </div>
    </div>
  );
}

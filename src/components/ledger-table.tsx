"use client";

import { Button } from "@/components/ui/button";
import type { Scenario, SimRow } from "@/lib/types";
import { fmtMan } from "@/lib/format";
import { exportCsv, exportJson } from "@/lib/export";

interface LedgerTableProps {
  scenario: Scenario;
  rows: SimRow[];
}

export function LedgerTable({ scenario, rows }: LedgerTableProps) {
  return (
    <div className="bg-stone-50 border border-stone-200 rounded-lg">
      <div className="px-4 py-2.5 border-b border-stone-200 flex items-center justify-between">
        <div className="flex items-baseline gap-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-900">
            LEDGER
          </span>
          <span className="text-[11px] text-stone-500">
            年齢別の収支明細
          </span>
        </div>
        <div className="flex gap-1.5">
          <Button
            variant="outline"
            size="xs"
            onClick={() => exportCsv(scenario, rows)}
          >
            CSV
          </Button>
          <Button
            variant="outline"
            size="xs"
            onClick={() => exportJson(scenario, rows)}
          >
            JSON
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto max-h-96 overflow-y-auto">
        <table className="w-full text-xs font-mono tabular-nums">
          <thead className="sticky top-0 bg-stone-50 z-10">
            <tr className="text-stone-500 border-b border-stone-300">
              <th className="text-left py-1.5 px-2 font-medium">年齢</th>
              <th className="text-right px-2 font-medium">収入</th>
              <th className="text-right px-2 font-medium">支出</th>
              <th className="text-right px-2 font-medium">住居</th>
              <th className="text-right px-2 font-medium">教育</th>
              <th className="text-right px-2 font-medium">イベント</th>
              <th className="text-right px-2 font-medium">差額</th>
              <th className="text-right px-2 font-medium">資産残高</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.age}
                className={`border-b border-stone-200 ${r.assets < 0 ? "bg-red-50" : ""}`}
              >
                <td className="py-1 px-2">{r.age}</td>
                <td className="text-right px-2">{fmtMan(r.income)}</td>
                <td className="text-right px-2">{fmtMan(r.expense)}</td>
                <td className="text-right px-2 text-stone-500">
                  {fmtMan(r.housingCost)}
                </td>
                <td className="text-right px-2 text-stone-500">
                  {fmtMan(r.eduCost)}
                </td>
                <td className="text-right px-2 text-stone-500">
                  {r.eventCost > 0 ? fmtMan(r.eventCost) : "—"}
                </td>
                <td
                  className={`text-right px-2 ${r.net < 0 ? "text-red-700" : ""}`}
                >
                  {fmtMan(r.net)}
                </td>
                <td
                  className={`text-right px-2 font-medium ${r.assets < 0 ? "text-red-700" : ""}`}
                >
                  {fmtMan(r.assets)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

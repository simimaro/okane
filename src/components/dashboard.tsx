"use client";

import { useMemo, useEffect } from "react";
import type { Scenario } from "@/lib/types";
import { simulate, extractKpi } from "@/lib/simulate";
import { KpiCard } from "@/components/kpi-card";
import { AssetChart } from "@/components/asset-chart";
import { CashflowChart } from "@/components/cashflow-chart";
import { LedgerTable } from "@/components/ledger-table";

interface DashboardProps {
  scenarioA: Scenario;
  scenarioB: Scenario;
  compare: boolean;
}

export function Dashboard({ scenarioA, scenarioB, compare }: DashboardProps) {
  const rowsA = useMemo(() => simulate(scenarioA), [scenarioA]);
  const rowsB = useMemo(
    () => (compare ? simulate(scenarioB) : null),
    [scenarioB, compare],
  );

  const kpiA = useMemo(
    () => extractKpi(rowsA, scenarioA.retireAge),
    [rowsA, scenarioA.retireAge],
  );
  const kpiB = useMemo(
    () =>
      rowsB ? extractKpi(rowsB, scenarioB.retireAge) : null,
    [rowsB, scenarioB.retireAge],
  );

  useEffect(() => {
    const timer = setTimeout(() => window.dispatchEvent(new Event("resize")), 100);
    return () => clearTimeout(timer);
  }, []);

  const mergedData = useMemo(() => {
    const map = new Map<
      number,
      { age: number; A_assets?: number; B_assets?: number }
    >();
    for (const r of rowsA) {
      map.set(r.age, { age: r.age, A_assets: r.assets });
    }
    if (rowsB) {
      for (const r of rowsB) {
        const cur = map.get(r.age) ?? { age: r.age };
        map.set(r.age, { ...cur, B_assets: r.assets });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.age - b.age);
  }, [rowsA, rowsB]);

  return (
    <div className="px-4 sm:px-6 py-5 space-y-6">
      {/* KPI */}
      <div className={`grid gap-3 ${compare ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
        <KpiCard label={scenarioA.name} kpi={kpiA} color={scenarioA.color} />
        {compare && kpiB ? (
          <KpiCard
            label={scenarioB.name}
            kpi={kpiB}
            color={scenarioB.color}
          />
        ) : !compare ? null : (
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4 flex items-center justify-center">
            <span className="text-xs text-stone-400">
              シナリオBを有効化すると比較できます
            </span>
          </div>
        )}
      </div>

      {/* Asset chart */}
      <AssetChart
        data={mergedData}
        nameA={scenarioA.name}
        colorA={scenarioA.color}
        nameB={compare ? scenarioB.name : undefined}
        colorB={compare ? scenarioB.color : undefined}
        compare={compare}
      />

      {/* Cashflow */}
      <CashflowChart data={rowsA} name={scenarioA.name} />

      {/* Ledger */}
      <LedgerTable scenario={scenarioA} rows={rowsA} />
    </div>
  );
}

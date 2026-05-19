import type { Scenario, SimRow } from "./types";

function dateStr(): string {
  const d = new Date();
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
}

function sanitizeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9　-鿿゠-ヿ぀-ゟ_-]/g, "_");
}

function download(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportCsv(scenario: Scenario, rows: SimRow[]): void {
  const BOM = "﻿";
  const header = [
    "年齢",
    "収入",
    "本人収入",
    "配偶者収入",
    "年金",
    "支出",
    "生活費",
    "住居費",
    "教育費",
    "イベント費",
    "差額",
    "資産残高",
  ].join(",");

  const lines = rows.map((r) =>
    [
      r.age,
      r.income,
      r.selfIncome,
      r.partnerIncome,
      r.pensionIncome,
      r.expense,
      r.livingCost,
      r.housingCost,
      r.eduCost,
      r.eventCost,
      r.net,
      r.assets,
    ].join(","),
  );

  const csv = BOM + [header, ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  download(blob, `lifeplan_${sanitizeName(scenario.name)}_${dateStr()}.csv`);
}

export function exportJson(scenario: Scenario, rows: SimRow[]): void {
  const payload = {
    scenario,
    rows,
    exportedAt: new Date().toISOString(),
  };
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  download(blob, `lifeplan_${sanitizeName(scenario.name)}_${dateStr()}.json`);
}

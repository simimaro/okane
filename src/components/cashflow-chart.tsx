"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import type { SimRow } from "@/lib/types";
import { fmtMan } from "@/lib/format";
import { useMounted } from "@/hooks/use-mounted";

interface CashflowChartProps {
  data: SimRow[];
  name: string;
}

export function CashflowChart({ data, name }: CashflowChartProps) {
  const mounted = useMounted();

  return (
    <div className="bg-stone-50 border border-stone-200 rounded-lg">
      <div className="px-4 py-2.5 border-b border-stone-200 flex items-baseline justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-900">
          CASH FLOW
        </span>
        <span className="text-[11px] text-stone-500">
          {name} の年次収入・支出・差額
        </span>
      </div>
      <div className="p-4">
        <div className="h-64 sm:h-72">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={data}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="2 4" stroke="#d6d3d1" />
                <XAxis
                  dataKey="age"
                  tick={{ fontSize: 11, fill: "#57534e" }}
                  tickFormatter={(v: number) => `${v}歳`}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#57534e" }}
                  tickFormatter={(v: number) => fmtMan(v)}
                  width={60}
                />
                <Tooltip
                  formatter={(v) => fmtMan(Number(v)) + "円"}
                  labelFormatter={(v) => `${v}歳`}
                  contentStyle={{
                    background: "#fafaf9",
                    border: "1px solid #78716c",
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine y={0} stroke="#78716c" />
                <Bar dataKey="income" name="収入" fill="#84a98c" />
                <Bar dataKey="expense" name="支出" fill="#c1666b" />
                <Line
                  type="monotone"
                  dataKey="net"
                  name="差額"
                  stroke="#1c1917"
                  strokeWidth={1.5}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

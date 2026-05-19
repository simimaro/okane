"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { fmtMan } from "@/lib/format";
import { useMounted } from "@/hooks/use-mounted";

interface MergedRow {
  age: number;
  A_assets?: number;
  B_assets?: number;
}

interface AssetChartProps {
  data: MergedRow[];
  nameA: string;
  colorA: string;
  nameB?: string;
  colorB?: string;
  compare: boolean;
}

export function AssetChart({
  data,
  nameA,
  colorA,
  nameB,
  colorB,
  compare,
}: AssetChartProps) {
  const mounted = useMounted();

  return (
    <div className="bg-stone-50 border border-stone-200 rounded-lg">
      <div className="px-4 py-2.5 border-b border-stone-200 flex items-baseline justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-900">
          ASSET TRAJECTORY
        </span>
        <span className="text-[11px] text-stone-500">
          生涯の金融資産推移（名目値）
        </span>
      </div>
      <div className="p-4">
        <div className="h-72 sm:h-80">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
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
                <ReferenceLine y={0} stroke="#dc2626" strokeDasharray="3 3" />
                <Line
                  type="monotone"
                  dataKey="A_assets"
                  name={nameA}
                  stroke={colorA}
                  strokeWidth={2}
                  dot={false}
                />
                {compare && nameB && colorB && (
                  <Line
                    type="monotone"
                    dataKey="B_assets"
                    name={nameB}
                    stroke={colorB}
                    strokeWidth={2}
                    dot={false}
                    strokeDasharray="5 3"
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

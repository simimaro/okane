"use client";

import { useState, useCallback } from "react";
import { v4 as uuid } from "uuid";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Scenario, EduPath, HousingType, Child, BigEvent } from "@/lib/types";
import { EDU_PATH_OPTIONS } from "@/lib/education";
import { fmtMan } from "@/lib/format";

// --- Collapsible section ---
function Section({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-stone-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-2.5 text-left"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-stone-900 font-medium">
          {title}
        </span>
        <span className="text-stone-400 text-xs">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="pb-4 space-y-3">{children}</div>}
    </div>
  );
}

// --- Field wrapper ---
function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-[11px] uppercase tracking-[0.15em] text-stone-500">
          {label}
        </span>
        {hint != null && (
          <span className="text-xs text-stone-700 font-mono tabular-nums">
            {hint}
          </span>
        )}
      </div>
      {children}
    </label>
  );
}

// --- SliderField ---
function SliderField({
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  return (
    <div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => {
          const arr = Array.isArray(v) ? v : [v];
          onChange(arr[0]);
        }}
      />
      <div className="text-right text-xs text-stone-600 font-mono tabular-nums mt-1">
        {display}
      </div>
    </div>
  );
}

// --- NumField ---
function NumField({
  value,
  onChange,
  suffix,
  step = 1,
}: {
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
  step?: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <Input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="font-mono tabular-nums text-sm"
      />
      {suffix && (
        <span className="text-xs text-stone-500 whitespace-nowrap">
          {suffix}
        </span>
      )}
    </div>
  );
}

// --- Main editor ---
interface ScenarioEditorProps {
  scenario: Scenario;
  onChange: (s: Scenario) => void;
}

export function ScenarioEditor({ scenario: s, onChange }: ScenarioEditorProps) {
  const upd = useCallback(
    <K extends keyof Scenario>(k: K, v: Scenario[K]) => {
      onChange({ ...s, [k]: v });
    },
    [s, onChange],
  );

  const updChild = useCallback(
    (i: number, k: keyof Child, v: Child[keyof Child]) => {
      const next = [...s.children];
      next[i] = { ...next[i], [k]: v };
      upd("children", next);
    },
    [s.children, upd],
  );

  const addChild = useCallback(() => {
    upd("children", [
      ...s.children,
      { birthAge: s.startAge + 2, eduPath: "public_private" as EduPath },
    ]);
  }, [s.children, s.startAge, upd]);

  const rmChild = useCallback(
    (i: number) => {
      upd(
        "children",
        s.children.filter((_, idx) => idx !== i),
      );
    },
    [s.children, upd],
  );

  const updEvent = useCallback(
    (i: number, k: keyof BigEvent, v: BigEvent[keyof BigEvent]) => {
      const next = [...s.bigEvents];
      next[i] = { ...next[i], [k]: v };
      upd("bigEvents", next);
    },
    [s.bigEvents, upd],
  );

  const addEvent = useCallback(() => {
    upd("bigEvents", [
      ...s.bigEvents,
      {
        id: uuid(),
        age: s.startAge + 5,
        label: "新規イベント",
        cost: 1_000_000,
      },
    ]);
  }, [s.bigEvents, s.startAge, upd]);

  const rmEvent = useCallback(
    (i: number) => {
      upd(
        "bigEvents",
        s.bigEvents.filter((_, idx) => idx !== i),
      );
    },
    [s.bigEvents, upd],
  );

  const isSingle = s.familyType === "single";

  return (
    <div className="px-4">
      {/* Scenario name */}
      <div className="py-3 flex items-center gap-2">
        <span
          className="inline-block w-3 h-3 rounded-full"
          style={{ background: s.color }}
        />
        <input
          value={s.name}
          onChange={(e) => upd("name", e.target.value)}
          className="bg-transparent text-base font-medium border-b border-stone-300 focus:border-stone-900 focus:outline-none flex-1"
        />
      </div>

      {/* 基本情報 */}
      <Section title="基本情報">
        <Field label="現在の年齢" hint={`${s.startAge}歳`}>
          <SliderField
            value={s.startAge}
            min={18}
            max={70}
            step={1}
            onChange={(v) => upd("startAge", v)}
            display={`${s.startAge}歳`}
          />
        </Field>
        <Field label="計算終了年齢" hint={`${s.endAge}歳`}>
          <SliderField
            value={s.endAge}
            min={70}
            max={100}
            step={1}
            onChange={(v) => upd("endAge", v)}
            display={`${s.endAge}歳`}
          />
        </Field>
        <Field label="現在の金融資産" hint={fmtMan(s.currentAssets) + "円"}>
          <NumField
            value={s.currentAssets}
            onChange={(v) => upd("currentAssets", v)}
            suffix="円"
            step={100000}
          />
        </Field>
      </Section>

      {/* 収入 */}
      <Section title="収入">
        <Field label="本人 年収（額面）" hint={fmtMan(s.annualIncome) + "円"}>
          <NumField
            value={s.annualIncome}
            onChange={(v) => upd("annualIncome", v)}
            suffix="円"
            step={100000}
          />
        </Field>
        <Field label="年収成長率" hint={`${s.incomeGrowth.toFixed(1)}%/年`}>
          <SliderField
            value={s.incomeGrowth}
            min={-2}
            max={8}
            step={0.1}
            onChange={(v) => upd("incomeGrowth", v)}
            display={`${s.incomeGrowth.toFixed(1)}%/年`}
          />
        </Field>
        <Field label="本人 退職年齢" hint={`${s.retireAge}歳`}>
          <SliderField
            value={s.retireAge}
            min={45}
            max={75}
            step={1}
            onChange={(v) => upd("retireAge", v)}
            display={`${s.retireAge}歳`}
          />
        </Field>
        <Field label="本人 年金開始年齢" hint={`${s.pensionAge}歳`}>
          <SliderField
            value={s.pensionAge}
            min={60}
            max={75}
            step={1}
            onChange={(v) => upd("pensionAge", v)}
            display={`${s.pensionAge}歳`}
          />
        </Field>
        <Field label="本人 年金（年額）" hint={fmtMan(s.annualPension) + "円"}>
          <NumField
            value={s.annualPension}
            onChange={(v) => upd("annualPension", v)}
            suffix="円/年"
            step={50000}
          />
        </Field>

        {!isSingle && (
          <>
            <div className="border-t border-stone-200 pt-2 mt-2" />
            <Field
              label="配偶者 年収（額面）"
              hint={fmtMan(s.partnerIncome) + "円"}
            >
              <NumField
                value={s.partnerIncome}
                onChange={(v) => upd("partnerIncome", v)}
                suffix="円"
                step={100000}
              />
            </Field>
            <Field
              label="配偶者 年収成長率"
              hint={`${s.partnerIncomeGrowth.toFixed(1)}%/年`}
            >
              <SliderField
                value={s.partnerIncomeGrowth}
                min={-2}
                max={8}
                step={0.1}
                onChange={(v) => upd("partnerIncomeGrowth", v)}
                display={`${s.partnerIncomeGrowth.toFixed(1)}%/年`}
              />
            </Field>
            <Field
              label="配偶者 退職年齢"
              hint={`${s.partnerRetireAge}歳`}
            >
              <SliderField
                value={s.partnerRetireAge}
                min={45}
                max={75}
                step={1}
                onChange={(v) => upd("partnerRetireAge", v)}
                display={`${s.partnerRetireAge}歳`}
              />
            </Field>
            <Field
              label="配偶者 年金開始年齢"
              hint={`${s.partnerPensionAge}歳`}
            >
              <SliderField
                value={s.partnerPensionAge}
                min={60}
                max={75}
                step={1}
                onChange={(v) => upd("partnerPensionAge", v)}
                display={`${s.partnerPensionAge}歳`}
              />
            </Field>
            <Field
              label="配偶者 年金（年額）"
              hint={fmtMan(s.partnerPension) + "円"}
            >
              <NumField
                value={s.partnerPension}
                onChange={(v) => upd("partnerPension", v)}
                suffix="円/年"
                step={50000}
              />
            </Field>
          </>
        )}
      </Section>

      {/* 支出 */}
      <Section title="支出 / 生活">
        <Field
          label="生活費（月額・住居/趣味除く）"
          hint={`${(s.livingExpense / 10000).toFixed(1)}万円/月`}
        >
          <SliderField
            value={s.livingExpense}
            min={100000}
            max={600000}
            step={5000}
            onChange={(v) => upd("livingExpense", v)}
            display={`${(s.livingExpense / 10000).toFixed(1)}万円/月`}
          />
        </Field>
        <Field
          label="退職後の生活費比率"
          hint={`${s.retireLivingRatio}%`}
        >
          <SliderField
            value={s.retireLivingRatio}
            min={50}
            max={120}
            step={5}
            onChange={(v) => upd("retireLivingRatio", v)}
            display={`${s.retireLivingRatio}%`}
          />
        </Field>
        <Field
          label="趣味・娯楽（月額）"
          hint={`${(s.hobbyMonthly / 10000).toFixed(1)}万円/月`}
        >
          <SliderField
            value={s.hobbyMonthly}
            min={0}
            max={150000}
            step={1000}
            onChange={(v) => upd("hobbyMonthly", v)}
            display={`${(s.hobbyMonthly / 10000).toFixed(1)}万円/月`}
          />
        </Field>
      </Section>

      {/* 住宅 */}
      <Section title="住宅">
        <Field label="形態">
          <Select
            value={s.housingType}
            onValueChange={(v) => { if (v) upd("housingType", v as HousingType); }}
          >
            <SelectTrigger className="w-full text-sm">
              <SelectValue>
                {(value: string | null) => {
                  if (value === "own") return "持ち家（購入）";
                  return "賃貸";
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rent">賃貸</SelectItem>
              <SelectItem value="own">持ち家（購入）</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field
          label="家賃（月額）"
          hint={`${(s.rent / 10000).toFixed(1)}万円/月`}
        >
          <SliderField
            value={s.rent}
            min={30000}
            max={300000}
            step={1000}
            onChange={(v) => upd("rent", v)}
            display={`${(s.rent / 10000).toFixed(1)}万円/月`}
          />
        </Field>
        {s.housingType === "own" && (
          <>
            <Field label="購入価格" hint={fmtMan(s.homePrice) + "円"}>
              <NumField
                value={s.homePrice}
                onChange={(v) => upd("homePrice", v)}
                suffix="円"
                step={500000}
              />
            </Field>
            <Field label="購入時年齢" hint={`${s.homeBuyAge}歳`}>
              <SliderField
                value={s.homeBuyAge}
                min={s.startAge}
                max={70}
                step={1}
                onChange={(v) => upd("homeBuyAge", v)}
                display={`${s.homeBuyAge}歳`}
              />
            </Field>
            <Field label="頭金" hint={fmtMan(s.downPayment) + "円"}>
              <NumField
                value={s.downPayment}
                onChange={(v) => upd("downPayment", v)}
                suffix="円"
                step={500000}
              />
            </Field>
            <Field label="ローン年数" hint={`${s.loanYears}年`}>
              <SliderField
                value={s.loanYears}
                min={10}
                max={35}
                step={1}
                onChange={(v) => upd("loanYears", v)}
                display={`${s.loanYears}年`}
              />
            </Field>
            <Field label="ローン金利" hint={`${s.loanRate.toFixed(2)}%`}>
              <SliderField
                value={s.loanRate}
                min={0}
                max={5}
                step={0.05}
                onChange={(v) => upd("loanRate", v)}
                display={`${s.loanRate.toFixed(2)}%`}
              />
            </Field>
            <Field
              label="維持費率（年率）"
              hint={`${s.maintenanceRate.toFixed(1)}%`}
            >
              <SliderField
                value={s.maintenanceRate}
                min={0}
                max={3}
                step={0.1}
                onChange={(v) => upd("maintenanceRate", v)}
                display={`${s.maintenanceRate.toFixed(1)}%`}
              />
            </Field>
          </>
        )}
      </Section>

      {/* 子ども */}
      {!isSingle && (
        <Section title="子ども / 教育">
          <Field
            label="出産費用（1人あたり自己負担）"
            hint={fmtMan(s.birthCostPerChild) + "円"}
          >
            <NumField
              value={s.birthCostPerChild}
              onChange={(v) => upd("birthCostPerChild", v)}
              suffix="円"
              step={50000}
            />
          </Field>
          {s.children.map((c, i) => (
            <div key={i} className="bg-stone-100 p-2.5 rounded space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-700">
                  子ども {i + 1}
                </span>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => rmChild(i)}
                  className="text-stone-500 hover:text-stone-900"
                >
                  削除
                </Button>
              </div>
              <Field label="出産時の親年齢" hint={`${c.birthAge}歳`}>
                <SliderField
                  value={c.birthAge}
                  min={s.startAge}
                  max={s.startAge + 25}
                  step={1}
                  onChange={(v) => updChild(i, "birthAge", v)}
                  display={`${c.birthAge}歳`}
                />
              </Field>
              <Field label="進学プラン">
                <Select
                  value={c.eduPath}
                  onValueChange={(v) => {
                    if (v) updChild(i, "eduPath", v as EduPath);
                  }}
                >
                  <SelectTrigger className="w-full text-sm">
                    <SelectValue>
                      {(value: string | null) => {
                        const found = EDU_PATH_OPTIONS.find((o) => o.value === value);
                        return found?.label ?? "選択してください";
                      }}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {EDU_PATH_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
          ))}
          <button
            onClick={addChild}
            className="text-xs text-stone-700 underline underline-offset-4 hover:text-stone-900"
          >
            + 子どもを追加
          </button>
        </Section>
      )}

      {/* 大型イベント */}
      <Section title="大型イベント">
        {s.bigEvents.map((e, i) => (
          <div key={e.id} className="bg-stone-100 p-2.5 rounded space-y-2">
            <div className="flex items-center justify-between">
              <input
                value={e.label}
                onChange={(ev) => updEvent(i, "label", ev.target.value)}
                className="bg-transparent text-xs text-stone-800 border-b border-stone-300 focus:border-stone-900 focus:outline-none flex-1"
              />
              <Button
                variant="ghost"
                size="xs"
                onClick={() => rmEvent(i)}
                className="text-stone-500 hover:text-stone-900 ml-2"
              >
                削除
              </Button>
            </div>
            <Field label="発生年齢" hint={`${e.age}歳`}>
              <SliderField
                value={e.age}
                min={s.startAge}
                max={s.endAge}
                step={1}
                onChange={(v) => updEvent(i, "age", v)}
                display={`${e.age}歳`}
              />
            </Field>
            <Field label="金額" hint={fmtMan(e.cost) + "円"}>
              <NumField
                value={e.cost}
                onChange={(v) => updEvent(i, "cost", v)}
                suffix="円"
                step={100000}
              />
            </Field>
          </div>
        ))}
        <button
          onClick={addEvent}
          className="text-xs text-stone-700 underline underline-offset-4 hover:text-stone-900"
        >
          + イベントを追加
        </button>
      </Section>

      {/* 経済前提 */}
      <Section title="経済前提（インフレ・運用）">
        <Field label="インフレ率" hint={`${s.inflation.toFixed(1)}%/年`}>
          <SliderField
            value={s.inflation}
            min={0}
            max={6}
            step={0.1}
            onChange={(v) => upd("inflation", v)}
            display={`${s.inflation.toFixed(1)}%/年`}
          />
        </Field>
        <Field
          label="資産運用利回り"
          hint={`${s.investmentReturn.toFixed(1)}%/年`}
        >
          <SliderField
            value={s.investmentReturn}
            min={0}
            max={10}
            step={0.1}
            onChange={(v) => upd("investmentReturn", v)}
            display={`${s.investmentReturn.toFixed(1)}%/年`}
          />
        </Field>
        <Field
          label="年金インフレ追随率"
          hint={`${(s.pensionInflationRatio * 100).toFixed(0)}%`}
        >
          <SliderField
            value={s.pensionInflationRatio}
            min={0}
            max={1}
            step={0.05}
            onChange={(v) => upd("pensionInflationRatio", v)}
            display={`${(s.pensionInflationRatio * 100).toFixed(0)}%`}
          />
        </Field>
      </Section>
    </div>
  );
}

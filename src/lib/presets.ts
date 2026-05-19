import { v4 as uuid } from "uuid";
import type { FamilyType, Scenario } from "./types";

function base(
  name: string,
  color: string,
  familyType: FamilyType,
): Scenario {
  return {
    id: uuid(),
    name,
    color,
    familyType,

    startAge: 30,
    endAge: 90,
    currentAssets: 3_000_000,

    annualIncome: 5_000_000,
    incomeGrowth: 1.0,
    retireAge: 65,
    pensionAge: 65,
    annualPension: 1_800_000,

    partnerIncome: 0,
    partnerIncomeGrowth: 1.0,
    partnerRetireAge: 65,
    partnerPensionAge: 65,
    partnerPension: 0,

    livingExpense: 180_000,
    retireLivingRatio: 75,
    hobbyMonthly: 30_000,

    housingType: "rent",
    rent: 70_000,
    homePrice: 35_000_000,
    homeBuyAge: 35,
    downPayment: 5_000_000,
    loanYears: 35,
    loanRate: 1.3,
    maintenanceRate: 1.0,

    children: [],
    birthCostPerChild: 500_000,

    bigEvents: [],

    inflation: 2.0,
    investmentReturn: 4.0,
    pensionInflationRatio: 0.7,
  };
}

export function presetSingle(color = "#1c1917"): Scenario {
  return {
    ...base("独身プラン", color, "single"),
    livingExpense: 180_000,
    hobbyMonthly: 30_000,
    rent: 70_000,
    bigEvents: [
      { id: uuid(), age: 45, label: "車買い替え", cost: 2_500_000 },
    ],
  };
}

export function presetDinks(color = "#1c1917"): Scenario {
  return {
    ...base("DINKs プラン", color, "dinks"),
    livingExpense: 280_000,
    hobbyMonthly: 40_000,
    rent: 120_000,
    partnerIncome: 4_000_000,
    partnerIncomeGrowth: 1.0,
    partnerRetireAge: 65,
    partnerPensionAge: 65,
    partnerPension: 1_200_000,
    bigEvents: [
      { id: uuid(), age: 45, label: "車買い替え", cost: 2_500_000 },
      { id: uuid(), age: 55, label: "海外旅行", cost: 1_500_000 },
    ],
  };
}

export function presetFamily1(color = "#1c1917"): Scenario {
  return {
    ...base("子ども1人世帯", color, "family"),
    livingExpense: 300_000,
    hobbyMonthly: 20_000,
    rent: 100_000,
    partnerIncome: 3_000_000,
    partnerIncomeGrowth: 1.0,
    partnerRetireAge: 65,
    partnerPensionAge: 65,
    partnerPension: 1_000_000,
    children: [{ birthAge: 32, eduPath: "public_private" }],
    bigEvents: [
      { id: uuid(), age: 45, label: "車買い替え", cost: 2_500_000 },
      { id: uuid(), age: 60, label: "住宅リフォーム", cost: 3_000_000 },
    ],
  };
}

export function presetFamily2(color = "#1c1917"): Scenario {
  return {
    ...base("子ども2人世帯", color, "family"),
    livingExpense: 330_000,
    hobbyMonthly: 20_000,
    rent: 110_000,
    partnerIncome: 3_000_000,
    partnerIncomeGrowth: 1.0,
    partnerRetireAge: 65,
    partnerPensionAge: 65,
    partnerPension: 1_000_000,
    children: [
      { birthAge: 32, eduPath: "public_private" },
      { birthAge: 34, eduPath: "public_private" },
    ],
    bigEvents: [
      { id: uuid(), age: 45, label: "車買い替え", cost: 2_500_000 },
      { id: uuid(), age: 55, label: "車買い替え2", cost: 2_500_000 },
      { id: uuid(), age: 60, label: "住宅リフォーム", cost: 3_000_000 },
    ],
  };
}

export const PRESET_OPTIONS = [
  { value: "single", label: "独身" },
  { value: "dinks", label: "DINKs（共働き・子なし）" },
  { value: "family1", label: "子ども1人世帯" },
  { value: "family2", label: "子ども2人世帯" },
] as const;

export type PresetKey = (typeof PRESET_OPTIONS)[number]["value"];

export function createFromPreset(
  key: PresetKey,
  color = "#1c1917",
): Scenario {
  switch (key) {
    case "single":
      return presetSingle(color);
    case "dinks":
      return presetDinks(color);
    case "family1":
      return presetFamily1(color);
    case "family2":
      return presetFamily2(color);
  }
}

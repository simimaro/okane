import type { Scenario, SimRow } from "./types";
import { EDU_PATHS } from "./education";

export function toTakeHome(gross: number): number {
  if (gross <= 0) return 0;
  if (gross < 3_000_000) return gross * 0.82;
  if (gross < 5_000_000) return gross * 0.79;
  if (gross < 7_000_000) return gross * 0.77;
  if (gross < 10_000_000) return gross * 0.74;
  if (gross < 15_000_000) return gross * 0.70;
  return gross * 0.66;
}

function monthlyLoanPayment(
  principal: number,
  annualRatePct: number,
  years: number,
): number {
  if (principal <= 0 || years <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function simulate(s: Scenario): SimRow[] {
  const rows: SimRow[] = [];
  let assets = s.currentAssets;

  const loanPrincipal = Math.max(s.homePrice - s.downPayment, 0);
  const loanMonthly = monthlyLoanPayment(loanPrincipal, s.loanRate, s.loanYears);
  const isSingle = s.familyType === "single";

  for (let age = s.startAge; age <= s.endAge; age++) {
    const yearsFromStart = age - s.startAge;
    const infl = Math.pow(1 + s.inflation / 100, yearsFromStart);

    // --- Income (fix #1: individual takeHome) ---
    const selfWorking = age < s.retireAge;
    const partnerWorking = !isSingle && age < s.partnerRetireAge;

    const selfGrow = Math.pow(1 + s.incomeGrowth / 100, yearsFromStart);
    const partnerGrow = Math.pow(
      1 + s.partnerIncomeGrowth / 100,
      yearsFromStart,
    );

    const selfGross = selfWorking ? s.annualIncome * selfGrow : 0;
    const partnerGross = partnerWorking ? s.partnerIncome * partnerGrow : 0;

    const selfNet = toTakeHome(selfGross);
    const partnerNet = toTakeHome(partnerGross);

    const pensionInfl = Math.pow(
      1 + (s.inflation * s.pensionInflationRatio) / 100,
      yearsFromStart,
    );
    let pensionTotal = 0;
    if (age >= s.pensionAge) pensionTotal += s.annualPension * pensionInfl;
    if (!isSingle && age >= s.partnerPensionAge)
      pensionTotal += s.partnerPension * pensionInfl;

    const income = selfNet + partnerNet + pensionTotal;

    // --- Expenses ---

    // fix #3: retireLivingRatio applies only when BOTH are retired
    const bothRetired = isSingle
      ? age >= s.retireAge
      : age >= s.retireAge && age >= s.partnerRetireAge;
    const livingRatio = bothRetired ? s.retireLivingRatio / 100 : 1;
    const livingCost =
      (s.livingExpense * 12 * livingRatio + s.hobbyMonthly * 12) * infl;

    // fix #2: housing cost before purchase uses rent
    let housingCost = 0;
    if (s.housingType === "rent") {
      housingCost = s.rent * 12 * infl;
    } else {
      if (age < s.homeBuyAge) {
        housingCost = s.rent * 12 * infl;
      } else {
        if (age === s.homeBuyAge) {
          housingCost += s.downPayment;
        }
        const inLoan =
          age >= s.homeBuyAge && age < s.homeBuyAge + s.loanYears;
        if (inLoan) {
          housingCost += loanMonthly * 12;
        }
        housingCost += (s.homePrice * s.maintenanceRate) / 100 * infl;
      }
    }

    let eduCost = 0;
    for (const c of s.children) {
      const childAge = age - c.birthAge;
      if (childAge === 0) eduCost += s.birthCostPerChild;
      const path = EDU_PATHS[c.eduPath];
      if (childAge >= 0 && childAge < path.yearly.length) {
        eduCost += path.yearly[childAge] * infl;
      }
    }

    let eventCost = 0;
    for (const e of s.bigEvents) {
      if (e.age === age) eventCost += e.cost * infl;
    }

    const expense = livingCost + housingCost + eduCost + eventCost;
    const net = income - expense;
    assets = assets * (1 + s.investmentReturn / 100) + net;

    rows.push({
      age,
      income: Math.round(income),
      selfIncome: Math.round(selfNet),
      partnerIncome: Math.round(partnerNet),
      pensionIncome: Math.round(pensionTotal),
      expense: Math.round(expense),
      livingCost: Math.round(livingCost),
      housingCost: Math.round(housingCost),
      eduCost: Math.round(eduCost),
      eventCost: Math.round(eventCost),
      net: Math.round(net),
      assets: Math.round(assets),
    });
  }

  return rows;
}

export interface Kpi {
  endAssets: number;
  retireAssets: number;
  minAssets: number;
  minAge: number;
  bustAge: number | null;
}

export function extractKpi(rows: SimRow[], retireAge: number): Kpi {
  const end = rows[rows.length - 1];
  const minRow = rows.reduce((p, c) => (c.assets < p.assets ? c : p), rows[0]);
  const retireRow =
    rows.find((r) => r.age === retireAge) ?? rows[rows.length - 1];
  const bustRow = rows.find((r) => r.assets < 0);

  return {
    endAssets: end.assets,
    retireAssets: retireRow.assets,
    minAssets: minRow.assets,
    minAge: minRow.age,
    bustAge: bustRow?.age ?? null,
  };
}

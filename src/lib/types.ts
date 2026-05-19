export type EduPath =
  | "all_public"
  | "public_private"
  | "private_humanities"
  | "private_science"
  | "private_medical";

export type HousingType = "rent" | "own";

export type FamilyType = "single" | "dinks" | "family";

export interface Child {
  birthAge: number;
  eduPath: EduPath;
}

export interface BigEvent {
  id: string;
  age: number;
  label: string;
  cost: number;
}

export interface Scenario {
  id: string;
  name: string;
  color: string;
  familyType: FamilyType;

  startAge: number;
  endAge: number;
  currentAssets: number;

  annualIncome: number;
  incomeGrowth: number;
  retireAge: number;
  pensionAge: number;
  annualPension: number;

  partnerIncome: number;
  partnerIncomeGrowth: number;
  partnerRetireAge: number;
  partnerPensionAge: number;
  partnerPension: number;

  livingExpense: number;
  retireLivingRatio: number;
  hobbyMonthly: number;

  housingType: HousingType;
  rent: number;
  homePrice: number;
  homeBuyAge: number;
  downPayment: number;
  loanYears: number;
  loanRate: number;
  maintenanceRate: number;

  children: Child[];
  birthCostPerChild: number;

  bigEvents: BigEvent[];

  inflation: number;
  investmentReturn: number;
  pensionInflationRatio: number;
}

export interface SimRow {
  age: number;
  income: number;
  selfIncome: number;
  partnerIncome: number;
  pensionIncome: number;
  expense: number;
  livingCost: number;
  housingCost: number;
  eduCost: number;
  eventCost: number;
  net: number;
  assets: number;
}

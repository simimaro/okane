import type { Scenario } from "./types";

const STORAGE_KEY = "lifeplan:scenarios:v1";

interface SavedScenario {
  id: string;
  name: string;
  savedAt: string;
  data: Scenario;
}

interface StorageData {
  version: 1;
  savedAt: string;
  scenarios: SavedScenario[];
}

function read(): StorageData {
  if (typeof window === "undefined") {
    return { version: 1, savedAt: "", scenarios: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 1, savedAt: "", scenarios: [] };
    const parsed = JSON.parse(raw) as StorageData;
    if (parsed.version !== 1) {
      console.warn("Unknown storage version:", parsed.version);
      return { version: 1, savedAt: "", scenarios: [] };
    }
    return parsed;
  } catch {
    return { version: 1, savedAt: "", scenarios: [] };
  }
}

function write(data: StorageData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function listSaved(): SavedScenario[] {
  return read().scenarios;
}

export function saveScenario(scenario: Scenario): void {
  const data = read();
  const existing = data.scenarios.findIndex((s) => s.id === scenario.id);
  const entry: SavedScenario = {
    id: scenario.id,
    name: scenario.name,
    savedAt: new Date().toISOString(),
    data: scenario,
  };
  if (existing >= 0) {
    data.scenarios[existing] = entry;
  } else {
    data.scenarios.push(entry);
  }
  data.savedAt = new Date().toISOString();
  write(data);
}

export function loadScenario(id: string): Scenario | null {
  const data = read();
  const found = data.scenarios.find((s) => s.id === id);
  return found?.data ?? null;
}

export function deleteScenario(id: string): void {
  const data = read();
  data.scenarios = data.scenarios.filter((s) => s.id !== id);
  data.savedAt = new Date().toISOString();
  write(data);
}

export function clearAll(): void {
  localStorage.removeItem(STORAGE_KEY);
}

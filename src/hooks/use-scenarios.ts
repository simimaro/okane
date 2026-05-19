"use client";

import { useState, useCallback } from "react";
import type { Scenario } from "@/lib/types";
import type { PresetKey } from "@/lib/presets";
import { createFromPreset } from "@/lib/presets";
import {
  saveScenario,
  loadScenario,
  listSaved,
  deleteScenario,
} from "@/lib/storage";

export function useScenarios() {
  const [scenarioA, setScenarioA] = useState<Scenario>(() =>
    createFromPreset("family1", "#1c1917"),
  );
  const [scenarioB, setScenarioB] = useState<Scenario>(() =>
    createFromPreset("dinks", "#a16207"),
  );
  const [compare, setCompare] = useState(false);

  const applyPreset = useCallback(
    (target: "A" | "B", key: PresetKey) => {
      const color = target === "A" ? "#1c1917" : "#a16207";
      const s = createFromPreset(key, color);
      if (target === "A") setScenarioA(s);
      else setScenarioB(s);
    },
    [],
  );

  const save = useCallback(
    (target: "A" | "B") => {
      const s = target === "A" ? scenarioA : scenarioB;
      saveScenario(s);
    },
    [scenarioA, scenarioB],
  );

  const load = useCallback(
    (id: string, target: "A" | "B") => {
      const s = loadScenario(id);
      if (!s) return;
      if (target === "A") {
        setScenarioA({ ...s, color: "#1c1917" });
      } else {
        setScenarioB({ ...s, color: "#a16207" });
      }
    },
    [],
  );

  const reset = useCallback((target: "A" | "B") => {
    if (target === "A") {
      setScenarioA(createFromPreset("family1", "#1c1917"));
    } else {
      setScenarioB(createFromPreset("dinks", "#a16207"));
    }
  }, []);

  return {
    scenarioA,
    setScenarioA,
    scenarioB,
    setScenarioB,
    compare,
    setCompare,
    applyPreset,
    save,
    load,
    reset,
    listSaved,
    deleteScenario,
  };
}

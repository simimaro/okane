"use client";

import { useState, useCallback } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScenarioEditor } from "@/components/scenario-editor";
import { Dashboard } from "@/components/dashboard";
import { PresetPicker } from "@/components/preset-picker";
import { useScenarios } from "@/hooks/use-scenarios";
import type { PresetKey } from "@/lib/presets";

export default function Page() {
  const {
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
  } = useScenarios();

  const [activeTab, setActiveTab] = useState<string>("A");
  const [mobileView, setMobileView] = useState<string>("edit");
  const [loadDialogOpen, setLoadDialogOpen] = useState(false);
  const [savedList, setSavedList] = useState<
    { id: string; name: string; savedAt: string }[]
  >([]);

  const openLoadDialog = useCallback(() => {
    setSavedList(listSaved());
    setLoadDialogOpen(true);
  }, [listSaved]);

  const handlePreset = useCallback(
    (key: PresetKey) => {
      const target = compare && activeTab === "B" ? "B" : "A";
      applyPreset(target, key);
    },
    [compare, activeTab, applyPreset],
  );

  const handleSave = useCallback(() => {
    const target = compare && activeTab === "B" ? "B" : "A";
    save(target);
  }, [compare, activeTab, save]);

  const handleLoad = useCallback(
    (id: string) => {
      const target = compare && activeTab === "B" ? "B" : "A";
      load(id, target);
      setLoadDialogOpen(false);
    },
    [compare, activeTab, load],
  );

  const handleReset = useCallback(() => {
    const target = compare && activeTab === "B" ? "B" : "A";
    reset(target);
  }, [compare, activeTab, reset]);

  const handleDeleteSaved = useCallback(
    (id: string) => {
      deleteScenario(id);
      setSavedList(listSaved());
    },
    [deleteScenario, listSaved],
  );

  const currentScenario = compare && activeTab === "B" ? scenarioB : scenarioA;
  const currentSetScenario =
    compare && activeTab === "B" ? setScenarioB : setScenarioA;

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      {/* Header */}
      <header className="bg-stone-50 border-b border-stone-300 px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500">
            Lifetime Financial Atlas
          </div>
          <h1 className="text-lg sm:text-2xl font-light text-stone-900 mt-0.5 truncate">
            ライフプラン全部計算
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <label className="flex items-center gap-2 text-xs text-stone-700">
            <Switch
              checked={compare}
              onCheckedChange={(v: boolean) => setCompare(v)}
            />
            比較
          </label>
          <PresetPicker onSelect={handlePreset} />
          <Button variant="outline" size="xs" onClick={handleSave}>
            保存
          </Button>
          <Button variant="outline" size="xs" onClick={openLoadDialog}>
            読込
          </Button>
          <Button variant="ghost" size="xs" onClick={handleReset}>
            新規
          </Button>
        </div>
      </header>

      {/* Mobile tabs: edit / dashboard */}
      <div className="lg:hidden flex-1 flex flex-col">
        <Tabs value={mobileView} onValueChange={setMobileView} className="flex-1 flex flex-col">
          <TabsList className="w-full justify-center rounded-none border-b border-stone-300 bg-stone-50">
            <TabsTrigger value="edit">編集</TabsTrigger>
            <TabsTrigger value="dashboard">ダッシュボード</TabsTrigger>
          </TabsList>
          <TabsContent value="edit" className="flex-1">
            {compare && (
              <div className="flex gap-px bg-stone-300 mx-4 mt-3">
                <button
                  onClick={() => setActiveTab("A")}
                  className={`flex-1 py-2 text-[11px] uppercase tracking-[0.15em] ${activeTab === "A" ? "bg-stone-900 text-stone-50" : "bg-stone-50 text-stone-700"}`}
                >
                  Plan A
                </button>
                <button
                  onClick={() => setActiveTab("B")}
                  className={`flex-1 py-2 text-[11px] uppercase tracking-[0.15em] ${activeTab === "B" ? "bg-stone-900 text-stone-50" : "bg-stone-50 text-stone-700"}`}
                >
                  Plan B
                </button>
              </div>
            )}
            <div className="bg-stone-50 pb-4">
              <ScenarioEditor
                scenario={currentScenario}
                onChange={currentSetScenario}
              />
            </div>
          </TabsContent>
          <TabsContent value="dashboard" className="flex-1">
            <Dashboard
              scenarioA={scenarioA}
              scenarioB={scenarioB}
              compare={compare}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Desktop 2-pane */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-px bg-stone-300 flex-1">
        <aside className="col-span-4 bg-stone-50 max-h-[calc(100vh-73px)] overflow-y-auto">
          {compare && (
            <div className="flex gap-px bg-stone-300 mx-4 mt-3">
              <button
                onClick={() => setActiveTab("A")}
                className={`flex-1 py-2 text-[11px] uppercase tracking-[0.15em] ${activeTab === "A" ? "bg-stone-900 text-stone-50" : "bg-stone-50 text-stone-700"}`}
              >
                Plan A
              </button>
              <button
                onClick={() => setActiveTab("B")}
                className={`flex-1 py-2 text-[11px] uppercase tracking-[0.15em] ${activeTab === "B" ? "bg-stone-900 text-stone-50" : "bg-stone-50 text-stone-700"}`}
              >
                Plan B
              </button>
            </div>
          )}
          <ScenarioEditor
            scenario={currentScenario}
            onChange={currentSetScenario}
          />
        </aside>
        <main className="col-span-8 bg-stone-100 max-h-[calc(100vh-73px)] overflow-y-auto">
          <Dashboard
            scenarioA={scenarioA}
            scenarioB={scenarioB}
            compare={compare}
          />
        </main>
      </div>

      {/* Footer */}
      <footer className="px-4 sm:px-6 py-3 text-[10px] text-stone-500 border-t border-stone-300 bg-stone-50">
        ※
        簡易シミュレーション。年金はマクロ経済スライドを概算、手取りは年収レンジによる概算控除率で計算。教育費は文科省・日本政策金融公庫の目安。
      </footer>

      {/* Load dialog */}
      <Dialog open={loadDialogOpen} onOpenChange={setLoadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>保存済みシナリオの読み込み</DialogTitle>
            <DialogDescription>
              選択したシナリオで現在の編集内容を上書きします。
            </DialogDescription>
          </DialogHeader>
          {savedList.length === 0 ? (
            <p className="text-sm text-stone-500 py-4">
              保存済みのシナリオはありません。
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {savedList.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded p-2"
                >
                  <div>
                    <div className="text-sm font-medium">{s.name}</div>
                    <div className="text-xs text-stone-500">
                      {new Date(s.savedAt).toLocaleString("ja-JP")}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => handleLoad(s.id)}
                    >
                      読込
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleDeleteSaved(s.id)}
                    >
                      削除
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <DialogClose
            render={
              <Button variant="outline" className="mt-2" />
            }
          >
            閉じる
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  );
}

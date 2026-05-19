"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PRESET_OPTIONS, type PresetKey } from "@/lib/presets";

interface PresetPickerProps {
  onSelect: (key: PresetKey) => void;
}

export function PresetPicker({ onSelect }: PresetPickerProps) {
  const [pending, setPending] = useState<PresetKey | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <Select
        value=""
        onValueChange={(v) => {
          if (!v) return;
          setPending(v as PresetKey);
          setDialogOpen(true);
        }}
      >
        <SelectTrigger className="w-auto text-xs">
          <SelectValue placeholder="プリセット選択">
            {(value: string | null) => {
              if (!value) return "プリセット選択";
              const found = PRESET_OPTIONS.find((o) => o.value === value);
              return found?.label ?? "プリセット選択";
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {PRESET_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>プリセットを適用</AlertDialogTitle>
            <AlertDialogDescription>
              現在の編集内容を上書きします。よろしいですか？
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setPending(null);
                setDialogOpen(false);
              }}
            >
              キャンセル
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pending) onSelect(pending);
                setPending(null);
                setDialogOpen(false);
              }}
            >
              上書きする
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

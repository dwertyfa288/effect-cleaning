import { useState } from "react";
import { Save } from "lucide-react";
import { updateSolution } from "../../api/client";
import type { BusinessSolution } from "../../types/content";
import { ImageUploader } from "./ImageUploader";

interface SolutionsEditorProps {
  solutions: BusinessSolution[];
  onRefresh: () => Promise<void>;
  onToast: (message: string) => void;
}

export function SolutionsEditor({ solutions, onRefresh, onToast }: SolutionsEditorProps) {
  const [drafts, setDrafts] = useState<Record<string, BusinessSolution>>(() =>
    Object.fromEntries(solutions.map((s) => [s.id, { ...s }]))
  );
  const [savingId, setSavingId] = useState<string | null>(null);

  const getDraft = (sol: BusinessSolution): BusinessSolution => drafts[sol.id] ?? sol;

  const patchDraft = (
    id: string,
    patch: Partial<BusinessSolution>,
    fallback: BusinessSolution
  ) => {
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? fallback), ...patch },
    }));
  };

  const handleSave = async (sol: BusinessSolution) => {
    const current = getDraft(sol);
    setSavingId(sol.id);
    try {
      await updateSolution(current);
      await onRefresh();
      onToast(`Решение «${current.name}» обновлено`);
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка сохранения");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="admin-grid-2">
      {solutions.map((sol) => {
        const item = getDraft(sol);
        return (
          <div key={sol.id} className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="admin-field">
              <label>Название отрасли</label>
              <input
                type="text"
                className="admin-input"
                value={item.name}
                onChange={(e) => patchDraft(sol.id, { name: e.target.value }, sol)}
              />
            </div>

            <ImageUploader
              label="Фотография отрасли"
              value={item.image}
              onChange={(url) => patchDraft(sol.id, { image: url }, sol)}
            />

            <div className="admin-field">
              <label>Описание решения</label>
              <textarea
                className="admin-textarea"
                value={item.description}
                onChange={(e) => patchDraft(sol.id, { description: e.target.value }, sol)}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="admin-btn-sm admin-btn-sm--primary"
                disabled={savingId === sol.id}
                onClick={() => handleSave(sol)}
              >
                <Save size={14} />
                <span>{savingId === sol.id ? "Сохранение..." : "Сохранить решение"}</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

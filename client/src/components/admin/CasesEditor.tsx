import { useState } from "react";
import { Save } from "lucide-react";
import { saveFullContent } from "../../api/client";
import type { CaseItem, SiteContent } from "../../types/content";
import { ImageUploader } from "./ImageUploader";

interface CasesEditorProps {
  content: SiteContent;
  onRefresh: () => Promise<void>;
  onToast: (message: string) => void;
}

export function CasesEditor({ content, onRefresh, onToast }: CasesEditorProps) {
  const [items, setItems] = useState<CaseItem[]>(() =>
    content.cases.items.map((item) => ({ ...item }))
  );
  const [saving, setSaving] = useState(false);

  const updateItem = (idx: number, patch: Partial<CaseItem>) => {
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, ...patch } : item))
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveFullContent({
        ...content,
        cases: {
          ...content.cases,
          items,
        },
      });
      await onRefresh();
      onToast("Кейсы сотрудничества сохранены");
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="admin-toolbar">
        <button
          type="button"
          className="btn-leaf btn-leaf--primary"
          disabled={saving}
          onClick={handleSave}
        >
          <Save size={15} />
          <span>{saving ? "Сохранение..." : "Сохранить все кейсы"}</span>
        </button>
      </div>

      <div className="admin-grid-2">
        {items.map((item, idx) => (
          <div key={item.id} className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <ImageUploader
              label="Фотография кейса"
              value={item.image}
              onChange={(url) => updateItem(idx, { image: url })}
            />

            <div className="admin-field">
              <label>Заголовок кейса</label>
              <input
                type="text"
                className="admin-input"
                value={item.title}
                onChange={(e) => updateItem(idx, { title: e.target.value })}
              />
            </div>

            <div className="admin-grid-3">
              <div className="admin-field">
                <label>Место</label>
                <input
                  type="text"
                  className="admin-input"
                  value={item.place}
                  onChange={(e) => updateItem(idx, { place: e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label>Поверхность</label>
                <input
                  type="text"
                  className="admin-input"
                  value={item.surface}
                  onChange={(e) => updateItem(idx, { surface: e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label>Продукты</label>
                <input
                  type="text"
                  className="admin-input"
                  value={item.products}
                  onChange={(e) => updateItem(idx, { products: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-field">
              <label>Описание</label>
              <textarea
                className="admin-textarea"
                value={item.text}
                onChange={(e) => updateItem(idx, { text: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

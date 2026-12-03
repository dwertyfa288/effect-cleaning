import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { createManager, deleteManager, updateManager } from "../../api/client";
import type { Manager } from "../../types/content";
import { ImageUploader } from "./ImageUploader";

interface ManagersEditorProps {
  managers: Manager[];
  onRefresh: () => Promise<void>;
  onToast: (message: string) => void;
}

export function ManagersEditor({ managers, onRefresh, onToast }: ManagersEditorProps) {
  const [drafts, setDrafts] = useState<Record<string, Manager>>(() =>
    Object.fromEntries(managers.map((m) => [m.id, { ...m }]))
  );
  const [savingId, setSavingId] = useState<string | null>(null);

  const getDraft = (manager: Manager): Manager => drafts[manager.id] ?? manager;

  const patchDraft = (id: string, patch: Partial<Manager>, fallback: Manager) => {
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? fallback), ...patch },
    }));
  };

  const handleSave = async (manager: Manager) => {
    const current = getDraft(manager);
    setSavingId(manager.id);
    try {
      await updateManager(current);
      await onRefresh();
      onToast(`Сохранено: ${current.name}`);
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка сохранения");
    } finally {
      setSavingId(null);
    }
  };

  const handleAdd = async () => {
    try {
      const created = await createManager({
        id: "",
        name: "Новый менеджер",
        role: "Региональный менеджер по продукту",
        region: "",
        phone: "",
        email: "",
        photo: "",
      });
      await onRefresh();
      setDrafts((prev) => ({ ...prev, [created.id]: created }));
      onToast("Добавлена карточка менеджера");
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка добавления");
    }
  };

  const handleDelete = async (manager: Manager) => {
    if (!window.confirm(`Удалить менеджера «${manager.name}»?`)) {
      return;
    }
    try {
      await deleteManager(manager.id);
      await onRefresh();
      onToast(`Удалено: ${manager.name}`);
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка удаления");
    }
  };

  return (
    <div>
      <div className="admin-toolbar">
        <button type="button" className="btn-leaf btn-leaf--primary" onClick={handleAdd}>
          <Plus size={16} />
          <span>Добавить менеджера</span>
        </button>
      </div>

      <div className="admin-grid-2">
        {managers.map((manager) => {
          const item = getDraft(manager);
          return (
            <div key={manager.id} className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <ImageUploader
                label="Фото менеджера (портрет)"
                value={item.photo}
                onChange={(url) => patchDraft(manager.id, { photo: url }, manager)}
              />

              <div className="admin-field">
                <label>ФИО</label>
                <input
                  type="text"
                  className="admin-input"
                  value={item.name}
                  onChange={(e) => patchDraft(manager.id, { name: e.target.value }, manager)}
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>Должность</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={item.role}
                    onChange={(e) => patchDraft(manager.id, { role: e.target.value }, manager)}
                  />
                </div>
                <div className="admin-field">
                  <label>Регион</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={item.region}
                    onChange={(e) => patchDraft(manager.id, { region: e.target.value }, manager)}
                  />
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>Телефон</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={item.phone}
                    onChange={(e) => patchDraft(manager.id, { phone: e.target.value }, manager)}
                  />
                </div>
                <div className="admin-field">
                  <label>E-mail</label>
                  <input
                    type="email"
                    className="admin-input"
                    value={item.email}
                    onChange={(e) => patchDraft(manager.id, { email: e.target.value }, manager)}
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <button
                  type="button"
                  className="admin-btn-sm admin-btn-sm--danger"
                  onClick={() => handleDelete(manager)}
                >
                  <Trash2 size={14} />
                  <span>Удалить</span>
                </button>
                <button
                  type="button"
                  className="admin-btn-sm admin-btn-sm--primary"
                  disabled={savingId === manager.id}
                  onClick={() => handleSave(manager)}
                >
                  <Save size={14} />
                  <span>{savingId === manager.id ? "Сохранение..." : "Сохранить"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

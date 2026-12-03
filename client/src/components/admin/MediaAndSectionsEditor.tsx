import { useState } from "react";
import { Save } from "lucide-react";
import { saveFullContent } from "../../api/client";
import type { SiteContent } from "../../types/content";
import { ImageUploader } from "./ImageUploader";

interface MediaAndSectionsEditorProps {
  content: SiteContent;
  onRefresh: () => Promise<void>;
  onToast: (message: string) => void;
}

export function MediaAndSectionsEditor({
  content,
  onRefresh,
  onToast,
}: MediaAndSectionsEditorProps) {
  const [draft, setDraft] = useState<SiteContent>(() => structuredClone(content));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveFullContent(draft);
      await onRefresh();
      onToast("Все изображения и тексты сайта сохранены");
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="admin-toolbar">
        <button
          type="button"
          className="btn-leaf btn-leaf--primary"
          disabled={saving}
          onClick={handleSave}
        >
          <Save size={15} />
          <span>{saving ? "Сохранение..." : "Сохранить все изменения"}</span>
        </button>
      </div>

      <div className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>Главный баннер (Hero)</h3>
        <div className="admin-grid-2">
          <div className="admin-field">
            <label>Заголовок H1</label>
            <input
              type="text"
              className="admin-input"
              value={draft.hero.title}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, title: e.target.value } })
              }
            />
          </div>
          <div className="admin-field">
            <label>Телефон в шапке</label>
            <input
              type="text"
              className="admin-input"
              value={draft.hero.phone}
              onChange={(e) =>
                setDraft({ ...draft, hero: { ...draft.hero, phone: e.target.value } })
              }
            />
          </div>
        </div>

        <div className="admin-field">
          <label>Подзаголовок</label>
          <textarea
            className="admin-textarea"
            value={draft.hero.subtitle}
            onChange={(e) =>
              setDraft({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })
            }
          />
        </div>

        <ImageUploader
          label="Фоновое изображение главного баннера"
          value={draft.hero.image}
          onChange={(url) => setDraft({ ...draft, hero: { ...draft.hero, image: url } })}
        />
      </div>

      <div className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>
          Ключевые фотографии разделов
        </h3>

        <div className="admin-grid-2">
          <ImageUploader
            label="Поддержка клиентов — фото"
            value={draft.support.image}
            onChange={(url) =>
              setDraft({ ...draft, support: { ...draft.support, image: url } })
            }
          />

          <ImageUploader
            label="Преимущества — центральная канистра"
            value={draft.advantages.centerImage}
            contain
            onChange={(url) =>
              setDraft({
                ...draft,
                advantages: { ...draft.advantages, centerImage: url },
              })
            }
          />

          <ImageUploader
            label="Системы дозации — основное фото"
            value={draft.dosing.mainImage}
            onChange={(url) =>
              setDraft({ ...draft, dosing: { ...draft.dosing, mainImage: url } })
            }
          />

          <ImageUploader
            label="Обучение сотрудников — фото"
            value={draft.training.image}
            onChange={(url) =>
              setDraft({ ...draft, training: { ...draft.training, image: url } })
            }
          />
        </div>
      </div>

      <div className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>
          Отзыв в блоке преимуществ
        </h3>
        <ImageUploader
          label="Фото автора отзыва"
          value={draft.advantages.testimonial.image}
          contain
          onChange={(url) =>
            setDraft({
              ...draft,
              advantages: {
                ...draft.advantages,
                testimonial: { ...draft.advantages.testimonial, image: url },
              },
            })
          }
        />

        <div className="admin-grid-2">
          <div className="admin-field">
            <label>Автор</label>
            <input
              type="text"
              className="admin-input"
              value={draft.advantages.testimonial.author}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  advantages: {
                    ...draft.advantages,
                    testimonial: {
                      ...draft.advantages.testimonial,
                      author: e.target.value,
                    },
                  },
                })
              }
            />
          </div>
          <div className="admin-field">
            <label>Должность / компания</label>
            <input
              type="text"
              className="admin-input"
              value={draft.advantages.testimonial.role}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  advantages: {
                    ...draft.advantages,
                    testimonial: {
                      ...draft.advantages.testimonial,
                      role: e.target.value,
                    },
                  },
                })
              }
            />
          </div>
        </div>

        <div className="admin-field">
          <label>Текст отзыва</label>
          <textarea
            className="admin-textarea"
            value={draft.advantages.testimonial.quote}
            onChange={(e) =>
              setDraft({
                ...draft,
                advantages: {
                  ...draft.advantages,
                  testimonial: {
                    ...draft.advantages.testimonial,
                    quote: e.target.value,
                  },
                },
              })
            }
          />
        </div>
      </div>

      <div className="admin-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>
          Иконки преимуществ ({draft.advantages.items.length})
        </h3>
        <div className="admin-grid-2">
          {draft.advantages.items.map((item, idx) => (
            <ImageUploader
              key={item.id}
              label={item.title || `Преимущество #${idx + 1}`}
              value={item.icon}
              contain
              onChange={(url) => {
                const nextItems = draft.advantages.items.map((it, i) =>
                  i === idx ? { ...it, icon: url } : it
                );
                setDraft({
                  ...draft,
                  advantages: { ...draft.advantages, items: nextItems },
                });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

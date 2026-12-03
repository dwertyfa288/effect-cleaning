import { useMemo, useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { createProduct, deleteProduct, updateProduct } from "../../api/client";
import type { CatalogFilters, Product } from "../../types/content";
import { ImageUploader } from "./ImageUploader";

interface ProductsManagerProps {
  products: Product[];
  filters: CatalogFilters;
  onRefresh: () => Promise<void>;
  onToast: (message: string) => void;
}

function emptyProduct(): Product {
  return {
    id: "",
    name: "",
    line: "ALFA",
    shortDescription: "",
    fullDescription: "",
    composition: "",
    concentration: "",
    packaging: "",
    image: "",
    detailImage: "",
    dirtTypeIds: [],
    surfaceIds: [],
    phIds: [],
  };
}

export function ProductsManager({
  products,
  filters,
  onRefresh,
  onToast,
}: ProductsManagerProps) {
  const [search, setSearch] = useState("");
  const [lineFilter, setLineFilter] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      if (lineFilter && item.line.toUpperCase() !== lineFilter.toUpperCase()) {
        return false;
      }
      if (q && !`${item.name} ${item.shortDescription} ${item.line}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [products, search, lineFilter]);

  const handleSave = async () => {
    if (!editing || !editing.name.trim()) {
      onToast("Укажите название продукции");
      return;
    }
    setSaving(true);
    try {
      const payload: Product = {
        ...editing,
        detailImage: editing.detailImage || editing.image,
      };
      if (isNew) {
        await createProduct(payload);
        onToast(`Добавлен товар «${payload.name}»`);
      } else {
        await updateProduct(payload);
        onToast(`Товар «${payload.name}» обновлён`);
      }
      await onRefresh();
      setEditing(null);
      setIsNew(false);
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Удалить «${product.name}»?`)) {
      return;
    }
    try {
      await deleteProduct(product.id);
      await onRefresh();
      onToast(`Товар «${product.name}» удалён`);
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка удаления");
    }
  };

  const toggleId = (list: string[], id: string): string[] =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  return (
    <div>
      <div className="admin-toolbar">
        <input
          type="search"
          className="admin-input"
          style={{ maxWidth: 320 }}
          placeholder="Поиск товара..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="admin-select"
          style={{ maxWidth: 200 }}
          value={lineFilter}
          onChange={(e) => setLineFilter(e.target.value)}
        >
          <option value="">Все линейки</option>
          {filters.lines.map((l) => (
            <option key={l.id} value={l.label}>
              {l.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn-leaf btn-leaf--primary"
          onClick={() => {
            setEditing(emptyProduct());
            setIsNew(true);
          }}
        >
          <Plus size={16} />
          <span>Добавить товар</span>
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((product) => (
          <div key={product.id} className="admin-product-row">
            <div className="admin-product-row__thumb">
              {product.image && <img src={product.image} alt={product.name} />}
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <strong style={{ fontSize: 16 }}>{product.name}</strong>
                <span className="product-card__line">{product.line}</span>
              </div>
              <p
                style={{
                  margin: "4px 0 0",
                  fontSize: 13.5,
                  color: "#5a5953",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {product.shortDescription}
              </p>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                className="admin-btn-sm"
                onClick={() => {
                  setEditing({ ...product });
                  setIsNew(false);
                }}
              >
                <Pencil size={14} />
                <span>Изменить</span>
              </button>
              <button
                type="button"
                className="admin-btn-sm admin-btn-sm--danger"
                onClick={() => handleDelete(product)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div
            className="modal-dialog"
            style={{ maxWidth: 880 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setEditing(null)}
              aria-label="Закрыть"
            >
              <X size={18} />
            </button>

            <h2 style={{ margin: "0 0 22px", fontSize: 22, fontWeight: 900 }}>
              {isNew ? "Новый товар" : `Редактирование: ${editing.name}`}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>Название продукции</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  />
                </div>

                <div className="admin-field">
                  <label>Линейка</label>
                  <select
                    className="admin-select"
                    value={editing.line}
                    onChange={(e) => setEditing({ ...editing, line: e.target.value })}
                  >
                    {filters.lines.map((l) => (
                      <option key={l.id} value={l.label}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-grid-2">
                <ImageUploader
                  label="Фото карточки товара"
                  value={editing.image}
                  contain
                  onChange={(url) =>
                    setEditing({
                      ...editing,
                      image: url,
                      detailImage: editing.detailImage || url,
                    })
                  }
                />
                <ImageUploader
                  label="Детальное фото товара"
                  value={editing.detailImage}
                  contain
                  onChange={(url) => setEditing({ ...editing, detailImage: url })}
                />
              </div>

              <div className="admin-field">
                <label>Краткое описание (в карточке)</label>
                <textarea
                  className="admin-textarea"
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                />
              </div>

              <div className="admin-field">
                <label>Подробное описание</label>
                <textarea
                  className="admin-textarea"
                  value={editing.fullDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, fullDescription: e.target.value })
                  }
                />
              </div>

              <div className="admin-grid-3">
                <div className="admin-field">
                  <label>Состав</label>
                  <textarea
                    className="admin-textarea"
                    value={editing.composition}
                    onChange={(e) =>
                      setEditing({ ...editing, composition: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Концентрация</label>
                  <textarea
                    className="admin-textarea"
                    value={editing.concentration}
                    onChange={(e) =>
                      setEditing({ ...editing, concentration: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Фасовка</label>
                  <textarea
                    className="admin-textarea"
                    value={editing.packaging}
                    onChange={(e) =>
                      setEditing({ ...editing, packaging: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>pH-категория</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {filters.phLevels.map((opt) => {
                    const active = editing.phIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`line-chip ${active ? "line-chip--active" : ""}`}
                        onClick={() =>
                          setEditing({
                            ...editing,
                            phIds: toggleId(editing.phIds, opt.id),
                          })
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 8 }}>
                <button
                  type="button"
                  className="admin-btn-sm"
                  onClick={() => setEditing(null)}
                >
                  Отмена
                </button>
                <button
                  type="button"
                  className="btn-leaf btn-leaf--primary"
                  disabled={saving}
                  onClick={handleSave}
                >
                  <Save size={15} />
                  <span>{saving ? "Сохранение..." : "Сохранить товар"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

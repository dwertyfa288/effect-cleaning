import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import type { CatalogSection as CatalogData, Product } from "../../types/content";

interface CatalogSectionProps {
  catalog: CatalogData;
  onSelectProduct: (product: Product) => void;
}

const PAGE_SIZE = 9;

export function CatalogSection({ catalog, onSelectProduct }: CatalogSectionProps) {
  const [search, setSearch] = useState("");
  const [dirtId, setDirtId] = useState("");
  const [surfaceId, setSurfaceId] = useState("");
  const [phId, setPhId] = useState("");
  const [line, setLine] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return catalog.products.filter((prod) => {
      if (query) {
        const hay = `${prod.name} ${prod.shortDescription} ${prod.fullDescription} ${prod.line}`.toLowerCase();
        if (!hay.includes(query)) {
          return false;
        }
      }
      if (dirtId && !prod.dirtTypeIds.includes(dirtId)) {
        return false;
      }
      if (surfaceId && !prod.surfaceIds.includes(surfaceId)) {
        return false;
      }
      if (phId && !prod.phIds.includes(phId)) {
        return false;
      }
      if (line && prod.line.toUpperCase() !== line.toUpperCase()) {
        return false;
      }
      return true;
    });
  }, [catalog.products, search, dirtId, surfaceId, phId, line]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setSearch("");
    setDirtId("");
    setSurfaceId("");
    setPhId("");
    setLine("");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="eff-catalog" className="section section--warm section--curved-bottom">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Ассортимент продукции</span>
          <h2 className="section-title">{catalog.title}</h2>
          {catalog.subtitle && <p className="section-lead">{catalog.subtitle}</p>}
        </div>

        <div className="catalog-layout">
          <aside className="catalog-sidebar" aria-label="Фильтр каталога">
            <div className="filter-field">
              <label htmlFor="catalog-search">Поиск по названию</label>
              <div style={{ position: "relative" }}>
                <input
                  id="catalog-search"
                  type="search"
                  className="filter-input"
                  placeholder="Например, ALFA 101..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                />
                <Search
                  size={16}
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#5a5953",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-dirt">Тип загрязнения</label>
              <select
                id="filter-dirt"
                className="filter-select"
                value={dirtId}
                onChange={(e) => {
                  setDirtId(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">Все загрязнения</option>
                {catalog.filters.dirtTypes.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-surface">Поверхность</label>
              <select
                id="filter-surface"
                className="filter-select"
                value={surfaceId}
                onChange={(e) => {
                  setSurfaceId(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">Все поверхности</option>
                {catalog.filters.surfaces.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-ph">pH</label>
              <select
                id="filter-ph"
                className="filter-select"
                value={phId}
                onChange={(e) => {
                  setPhId(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">Любой pH</option>
                {catalog.filters.phLevels.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="filter-lines-title">По линейкам:</p>
              <div className="filter-lines-list" style={{ marginTop: 10 }}>
                {catalog.filters.lines.map((item) => {
                  const active = line.toUpperCase() === item.label.toUpperCase();
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`line-chip ${active ? "line-chip--active" : ""}`}
                      onClick={() => {
                        setLine(active ? "" : item.label);
                        setVisibleCount(PAGE_SIZE);
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className="btn-leaf btn-leaf--outline"
              onClick={resetFilters}
            >
              <RotateCcw size={15} />
              <span>Сбросить все фильтры</span>
            </button>
          </aside>

          <div>
            <div className="catalog-meta-bar">
              <span>
                Найдено средств: <strong>{filtered.length}</strong> из {catalog.products.length}
              </span>
              {line && <span>Линейка: <strong>{line}</strong></span>}
            </div>

            {displayed.length === 0 ? (
              <div className="catalog-empty">
                <p>По выбранным фильтрам средства не найдены.</p>
                <button
                  type="button"
                  className="btn-leaf btn-leaf--primary"
                  onClick={resetFilters}
                >
                  Показать весь каталог
                </button>
              </div>
            ) : (
              <>
                <div className="catalog-grid">
                  {displayed.map((product) => (
                    <article key={product.id} className="product-card">
                      <div className="product-card__head">
                        <h3 className="product-card__title">{product.name}</h3>
                        <span className="product-card__line">{product.line}</span>
                      </div>

                      <div className="product-card__media">
                        {product.image && (
                          <img src={product.image} alt={product.name} loading="lazy" />
                        )}
                      </div>

                      <p className="product-card__desc">{product.shortDescription}</p>

                      <button
                        type="button"
                        className="btn-leaf btn-leaf--outline"
                        onClick={() => onSelectProduct(product)}
                      >
                        Подробнее
                      </button>
                    </article>
                  ))}
                </div>

                {hasMore && (
                  <div className="catalog-more-wrap">
                    <button
                      type="button"
                      className="btn-leaf btn-leaf--primary"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    >
                      Показать ещё ({filtered.length - displayed.length})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import type { CatalogSection as CatalogData, Product } from "../../types/content";

interface CatalogSectionProps {
  catalog: CatalogData;
  onSelectProduct: (product: Product) => void;
}

const PAGE_SIZE = 8;

export function CatalogSection({
  catalog,
  onSelectProduct,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [dirtId, setDirtId] = useState("");
  const [surfaceId, setSurfaceId] = useState("");
  const [phId, setPhId] = useState("");
  const [lineId, setLineId] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return catalog.products.filter((product) => {
      if (dirtId && !product.dirtTypeIds.includes(dirtId)) return false;
      if (surfaceId && !product.surfaceIds.includes(surfaceId)) return false;
      if (phId && !product.phIds.includes(phId)) return false;
      if (lineId && product.line !== lineId) return false;
      if (query) {
        const haystack = `${product.name} ${product.shortDescription} ${product.line}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [catalog.products, dirtId, surfaceId, phId, lineId, searchQuery]);

  const hasActiveFilters = Boolean(
    searchQuery || dirtId || surfaceId || phId || lineId
  );

  const resetFilters = () => {
    setSearchQuery("");
    setDirtId("");
    setSurfaceId("");
    setPhId("");
    setLineId("");
    setVisibleCount(PAGE_SIZE);
  };

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remaining = filteredProducts.length - visibleProducts.length;

  return (
    <section id="eff-catalog" className="section section--warm">
      <div className="container">
        <div className="section-top">
          <div>
            <span className="section-eyebrow">Ассортимент продукции</span>
            <h2 className="section-title">{catalog.title}</h2>
            <p className="section-lead">{catalog.subtitle}</p>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-toolbar__row">
            <div className="catalog-search">
              <Search size={17} className="catalog-search__icon" />
              <input
                type="text"
                className="catalog-input"
                placeholder="Поиск средства, например ALFA 101..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              />
            </div>

            <select
              className="catalog-select"
              aria-label="Тип загрязнения"
              value={dirtId}
              onChange={(e) => {
                setDirtId(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              <option value="">Тип загрязнения</option>
              {catalog.filters.dirtTypes.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              className="catalog-select"
              aria-label="Поверхность"
              value={surfaceId}
              onChange={(e) => {
                setSurfaceId(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              <option value="">Поверхность</option>
              {catalog.filters.surfaces.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              className="catalog-select"
              aria-label="Уровень pH"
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

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={resetFilters}
              >
                <RotateCcw size={14} />
                <span>Сбросить</span>
              </button>
            )}
          </div>

          <div className="catalog-lines-bar">
            <div className="catalog-lines">
              <button
                type="button"
                className={`line-pill ${lineId === "" ? "line-pill--active" : ""}`}
                onClick={() => {
                  setLineId("");
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                Все линейки
              </button>
              {catalog.filters.lines.map((line) => (
                <button
                  key={line.id}
                  type="button"
                  className={`line-pill ${
                    lineId === line.label ? "line-pill--active" : ""
                  }`}
                  onClick={() => {
                    setLineId((prev) => (prev === line.label ? "" : line.label));
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  {line.label}
                </button>
              ))}
            </div>

            <div className="catalog-count">
              Показано <strong>{filteredProducts.length}</strong> из{" "}
              {catalog.products.length}
            </div>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="catalog-empty">
            <h3>По выбранным параметрам средства не найдены</h3>
            <p className="section-lead" style={{ margin: "10px auto 22px" }}>
              Попробуйте сбросить часть фильтров или изменить поисковый запрос.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={resetFilters}
            >
              Показать все средства
            </button>
          </div>
        ) : (
          <>
            <div className="catalog-grid">
              {visibleProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  className="product-card"
                  onClick={() => onSelectProduct(product)}
                >
                  <div className="product-card__stage">
                    {product.line && (
                      <span className="product-card__line">{product.line}</span>
                    )}
                    <img src={product.image} alt={product.name} loading="lazy" />
                  </div>

                  <div className="product-card__body">
                    <h3 className="product-card__title">{product.name}</h3>
                    <p className="product-card__desc">
                      {product.shortDescription || "Профессиональное моющее средство ТМ Effect"}
                    </p>
                    <div className="product-card__foot">
                      <span>Подробнее</span>
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {remaining > 0 && (
              <div className="catalog-more">
                <button
                  type="button"
                  className="btn btn--dark"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                >
                  Показать ещё ({remaining})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

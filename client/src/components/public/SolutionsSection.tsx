import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SolutionsSection as SolutionsData } from "../../types/content";

interface SolutionsSectionProps {
  solutions: SolutionsData;
  onSelectProductId: (productId: string) => void;
  onOpenInquiry: () => void;
}

export function SolutionsSection({
  solutions,
  onSelectProductId,
  onOpenInquiry,
}: SolutionsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselOffset, setCarouselOffset] = useState(0);

  const current = solutions.items[activeIndex] ?? solutions.items[0];
  if (!current) {
    return null;
  }

  const visibleCount = 3;
  const maxOffset = Math.max(0, current.products.length - visibleCount);
  const safeOffset = Math.min(carouselOffset, maxOffset);
  const visibleProducts = current.products.slice(safeOffset, safeOffset + visibleCount);

  const handleSelectTab = (index: number) => {
    setActiveIndex(index);
    setCarouselOffset(0);
  };

  return (
    <section id="eff-custom" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Effect Solution</span>
          <h2 className="section-title">{solutions.title}</h2>
          {solutions.subtitle && <p className="section-lead">{solutions.subtitle}</p>}
        </div>

        <div className="solutions-tabs" role="tablist" aria-label="Отраслевые решения">
          {solutions.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`solution-tab ${idx === activeIndex ? "solution-tab--active" : ""}`}
              onClick={() => handleSelectTab(idx)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="solution-panel">
          <div className="solution-panel__photo">
            {current.image && <img src={current.image} alt={current.name} />}
          </div>

          <div className="solution-panel__body">
            <p className="solution-panel__desc">{current.description}</p>

            {current.products.length > 0 && (
              <>
                <div className="solution-products-head">
                  <span className="solution-products-label">
                    Рекомендуемые средства ({current.products.length})
                  </span>
                  {current.products.length > visibleCount && (
                    <div className="solution-carousel-nav">
                      <button
                        type="button"
                        className="circle-nav-btn"
                        aria-label="Предыдущие средства"
                        onClick={() =>
                          setCarouselOffset((prev) => (prev <= 0 ? maxOffset : prev - 1))
                        }
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="circle-nav-btn"
                        aria-label="Следующие средства"
                        onClick={() =>
                          setCarouselOffset((prev) => (prev >= maxOffset ? 0 : prev + 1))
                        }
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="solution-products-grid">
                  {visibleProducts.map((prod, idx) => (
                    <button
                      key={`${prod.productId}-${idx}`}
                      type="button"
                      className="solution-prod-card"
                      onClick={() => onSelectProductId(prod.productId)}
                    >
                      {prod.image && <img src={prod.image} alt={prod.name} />}
                      <span>{prod.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            <div>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn-leaf btn-leaf--primary"
              >
                Узнать подробнее
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

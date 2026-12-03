import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { SolutionsSection as SolutionsData } from "../../types/content";

interface SolutionsSectionProps {
  solutions: SolutionsData;
  onSelectProductById: (productId: string) => void;
  onOpenInquiry: () => void;
}

export function SolutionsSection({
  solutions,
  onSelectProductById,
  onOpenInquiry,
}: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState(solutions.items[0]?.id ?? "");
  const active =
    solutions.items.find((item) => item.id === activeId) ?? solutions.items[0];

  if (!active) return null;

  return (
    <section id="eff-custom" className="section">
      <div className="container">
        <div className="section-top">
          <div>
            <span className="section-eyebrow">Effect Solution</span>
            <h2 className="section-title">{solutions.title}</h2>
            <p className="section-lead">{solutions.subtitle}</p>
          </div>
        </div>

        <div className="solutions-pills" role="tablist" aria-label="Отрасли бизнеса">
          {solutions.items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === active.id}
              className={`solution-pill ${
                item.id === active.id ? "solution-pill--active" : ""
              }`}
              onClick={() => setActiveId(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="solution-showcase">
          <div className="solution-hero-card">
            <img
              src={active.image}
              alt={active.name}
              className="solution-hero-card__img"
            />
            <div className="solution-hero-card__overlay">
              <span className="solution-hero-card__tag">Отраслевой комплекс</span>
              <h3>{active.name}</h3>
              <p>{active.description}</p>
            </div>
          </div>

          <div className="solution-products-panel">
            <div>
              <div className="solution-products-head">
                <h4>Рекомендуемые средства ({active.products.length})</h4>
              </div>

              <div className="solution-products-list" style={{ marginTop: 18 }}>
                {active.products.slice(0, 6).map((prod) => (
                  <button
                    key={prod.productId}
                    type="button"
                    className="solution-mini-card"
                    onClick={() => onSelectProductById(prod.productId)}
                  >
                    <img src={prod.image} alt={prod.name} />
                    <span>{prod.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary"
              onClick={onOpenInquiry}
            >
              <span>Подобрать комплекс для «{active.name}»</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

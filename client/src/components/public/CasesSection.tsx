import { useState } from "react";
import type { CasesSection as CasesData } from "../../types/content";

interface CasesSectionProps {
  cases: CasesData;
}

export function CasesSection({ cases }: CasesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = cases.items[activeIndex];

  if (!current) return null;

  return (
    <section id="clean-cases" className="section section--warm">
      <div className="container">
        <div className="section-top">
          <div>
            <span className="section-eyebrow">Реальные результаты</span>
            <h2 className="section-title">{cases.title}</h2>
            <p className="section-lead">{cases.subtitle}</p>
          </div>
        </div>

        <div className="cases-showcase">
          <div className="cases-showcase__media">
            <img src={current.image} alt={current.title} />
          </div>

          <div className="cases-showcase__content">
            <div>
              <h3 className="cases-showcase__title">{current.title}</h3>

              <div className="cases-meta">
                {current.place && (
                  <span className="cases-meta__chip">
                    <strong>Объект:</strong> {current.place}
                  </span>
                )}
                {current.surface && (
                  <span className="cases-meta__chip">
                    <strong>Поверхность:</strong> {current.surface}
                  </span>
                )}
                {current.products && (
                  <span className="cases-meta__chip">
                    <strong>Средство:</strong> {current.products}
                  </span>
                )}
              </div>

              <p className="cases-showcase__text">{current.text}</p>
            </div>

            <div className="catalog-count">
              Кейс <strong>{activeIndex + 1}</strong> из {cases.items.length}
            </div>
          </div>
        </div>

        <div className="cases-strip">
          {cases.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`case-thumb-btn ${
                idx === activeIndex ? "case-thumb-btn--active" : ""
              }`}
              onClick={() => setActiveIndex(idx)}
            >
              0{idx + 1}. {item.place || item.title.slice(0, 28)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CasesSection as CasesData } from "../../types/content";

interface CasesSectionProps {
  cases: CasesData;
  onOpenInquiry: () => void;
}

export function CasesSection({ cases, onOpenInquiry }: CasesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = cases.items[activeIndex] ?? cases.items[0];

  if (!current) {
    return null;
  }

  const prev = () =>
    setActiveIndex((idx) => (idx <= 0 ? cases.items.length - 1 : idx - 1));
  const next = () =>
    setActiveIndex((idx) => (idx >= cases.items.length - 1 ? 0 : idx + 1));

  return (
    <section id="clean-cases" className="section section--warm section--curved-bottom">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Реальные результаты</span>
          <h2 className="section-title">{cases.title}</h2>
          {cases.subtitle && <p className="section-lead">{cases.subtitle}</p>}
        </div>

        <div className="cases-showcase">
          <div className="cases-showcase__media">
            {current.image && <img src={current.image} alt={current.title} />}
          </div>

          <div className="cases-showcase__body">
            <h3 className="cases-showcase__title">{current.title}</h3>

            <div className="cases-meta-grid">
              <div className="cases-meta-cell">
                <span>Место</span>
                <strong>{current.place || "—"}</strong>
              </div>
              <div className="cases-meta-cell">
                <span>Поверхность</span>
                <strong>{current.surface || "—"}</strong>
              </div>
              <div className="cases-meta-cell">
                <span>Продукты</span>
                <strong>{current.products || "—"}</strong>
              </div>
            </div>

            <p className="cases-showcase__text">{current.text}</p>

            <div className="cases-controls">
              <button
                type="button"
                className="btn-leaf btn-leaf--primary"
                onClick={onOpenInquiry}
              >
                Оставить заявку
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div className="cases-dots">
                  {cases.items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Кейс ${idx + 1}`}
                      className={`case-dot ${idx === activeIndex ? "case-dot--active" : ""}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>
                <div className="solution-carousel-nav">
                  <button
                    type="button"
                    className="circle-nav-btn"
                    aria-label="Предыдущий кейс"
                    onClick={prev}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="circle-nav-btn"
                    aria-label="Следующий кейс"
                    onClick={next}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

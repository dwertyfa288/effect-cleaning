import { Check, Minus } from "lucide-react";
import type {
  DosingSection as DosingData,
  SavingsSection as SavingsData,
} from "../../types/content";

interface SavingsSectionProps {
  savings: SavingsData;
  dosing: DosingData;
}

function capitalizeFirst(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function SavingsSection({ savings, dosing }: SavingsSectionProps) {
  const usualItems = savings.items.slice(0, 2);
  const effectItems = savings.items.slice(2);

  const dosingTextItems = dosing.items.filter(
    (item) => item.description.trim().length > 0
  );
  const dosingEquipmentItems = dosing.items.filter(
    (item) => item.description.trim().length === 0 && item.title.trim().length > 0
  );

  const equipmentCards = [
    ...(dosing.mainImage
      ? [
          {
            id: "main-station",
            image: dosing.mainImage,
            title: "Автоматическая станция дозации",
          },
        ]
      : []),
    ...dosingEquipmentItems.map((item, idx) => ({
      id: item.id || `eq-${idx}`,
      image: item.icon,
      title: item.title,
    })),
  ];

  return (
    <>
      <section id="clean-save" className="section">
        <div className="container">
          <div className="savings-header">
            <span className="section-eyebrow">Оптимизация расходов</span>
            <h2 className="section-title">{capitalizeFirst(savings.title)}</h2>
          </div>

          <div className="savings-compare">
            <div className="savings-panel">
              <div className="savings-panel__badge">Обычные бытовые средства</div>
              <h3 className="savings-panel__heading">Почему бюджет уходит впустую</h3>
              <ul className="savings-list">
                {usualItems.map((item, idx) => (
                  <li key={item.id || idx} className="savings-list__item">
                    <span className="savings-list__icon savings-list__icon--muted">
                      <Minus size={16} />
                    </span>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="savings-panel savings-panel--effect">
              <div className="savings-panel__badge savings-panel__badge--accent">
                Профессиональная система Effect
              </div>
              <h3 className="savings-panel__heading">Контроль расхода и результат</h3>
              <ul className="savings-list">
                {effectItems.map((item, idx) => (
                  <li key={item.id || idx} className="savings-list__item">
                    <span className="savings-list__icon savings-list__icon--accent">
                      <Check size={16} />
                    </span>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="mix-sys" className="section section--warm">
        <div className="container">
          <div className="dosing-hero">
            <div>
              <span className="section-eyebrow">Точный расход концентратов</span>
              <h2 className="section-title">{capitalizeFirst(dosing.title)}</h2>
              {dosing.subtitle && (
                <p className="section-lead">{dosing.subtitle}</p>
              )}

              <div className="dosing-theses">
                {dosingTextItems.map((item, idx) => (
                  <div key={item.id || idx} className="dosing-thesis">
                    <div className="dosing-thesis__num">0{idx + 1}</div>
                    <div className="dosing-thesis__body">
                      {item.title && (
                        <h3>{capitalizeFirst(item.title)}</h3>
                      )}
                      <p>{capitalizeFirst(item.description)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {dosing.secondaryImage && (
              <div className="dosing-feature-photo">
                <img
                  src={dosing.secondaryImage}
                  alt="Оборудование дозации Aqua Water Systems"
                />
                <div className="dosing-feature-photo__caption">
                  <span>Партнёрское оборудование</span>
                  <strong>Aqua Water Systems · Италия</strong>
                </div>
              </div>
            )}
          </div>

          {equipmentCards.length > 0 && (
            <div className="dosing-gallery">
              {equipmentCards.map((card) => (
                <article key={card.id} className="dosing-device-card">
                  <div className="dosing-device-card__stage">
                    <img src={card.image} alt={card.title} />
                  </div>
                  <div className="dosing-device-card__title">{card.title}</div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

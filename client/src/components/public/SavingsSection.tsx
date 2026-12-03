import type {
  DosingSection as DosingData,
  SavingsSection as SavingsData,
} from "../../types/content";

interface SavingsSectionProps {
  savings: SavingsData;
  dosing: DosingData;
}

export function SavingsSection({ savings, dosing }: SavingsSectionProps) {
  const dosingTextItems = dosing.items.filter(
    (item) => item.description.trim().length > 0
  );
  const dosingEquipmentItems = dosing.items.filter(
    (item) => item.description.trim().length === 0 && item.title.trim().length > 0
  );

  return (
    <section id="clean-save" className="section section--dark">
      <div className="container">
        <span className="section-eyebrow">Оптимизация расходов</span>
        <h2 className="section-title">{savings.title}</h2>

        <div className="savings-grid">
          {savings.items.map((item, idx) => (
            <div key={item.id || idx} className="savings-card">
              <span className="savings-card__num">0{idx + 1}</span>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <hr className="dark-divider" />

        <div id="mix-sys" className="dosing-split">
          <div>
            <span className="section-eyebrow">Точный расход концентратов</span>
            <h2 className="section-title">{dosing.title}</h2>
            {dosing.subtitle && (
              <p className="section-lead">{dosing.subtitle}</p>
            )}

            <div className="dosing-points">
              {dosingTextItems.map((item, idx) => (
                <div key={item.id || idx} className="dosing-point">
                  {item.title && (
                    <h3 className="dosing-point__title">{item.title}</h3>
                  )}
                  <p className="dosing-point__text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="dosing-media">
            <div className="dosing-media__pair">
              <div className="dosing-media__card">
                <img src={dosing.mainImage} alt={dosing.title} />
              </div>
              {dosing.secondaryImage && (
                <div className="dosing-media__card dosing-media__card--cover">
                  <img
                    src={dosing.secondaryImage}
                    alt="Оборудование дозации Effect"
                  />
                </div>
              )}
            </div>

            {dosingEquipmentItems.length > 0 && (
              <div className="dosing-equipment-grid">
                {dosingEquipmentItems.map((item, idx) => (
                  <div key={item.id || idx} className="dosing-equipment-card">
                    {item.icon && (
                      <div className="dosing-equipment-card__thumb">
                        <img src={item.icon} alt={item.title} />
                      </div>
                    )}
                    <div className="dosing-equipment-card__title">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

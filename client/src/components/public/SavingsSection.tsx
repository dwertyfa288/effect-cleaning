import type {
  DosingSection as DosingData,
  SavingsSection as SavingsData,
} from "../../types/content";

interface SavingsSectionProps {
  savings: SavingsData;
  dosing: DosingData;
}

export function SavingsSection({ savings, dosing }: SavingsSectionProps) {
  return (
    <section id="clean-save" className="section section--dark">
      <div className="container">
        <div className="section-top section-top--narrow">
          <span className="section-eyebrow">Оптимизация расходов</span>
          <h2 className="section-title">{savings.title}</h2>
        </div>

        <div className="savings-grid">
          {savings.items.map((item, idx) => (
            <div key={item.id || idx} className="savings-card">
              <span className="savings-card__num">0{idx + 1}</span>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div id="mix-sys" className="dosing-split">
          <div>
            <span className="section-eyebrow">Точный расход концентратов</span>
            <h2 className="section-title">{dosing.title}</h2>
            <p className="section-lead">{dosing.subtitle}</p>

            <div className="dosing-points">
              {dosing.items.map((item, idx) => (
                <div key={item.id || idx} className="dosing-point">
                  {item.description}
                </div>
              ))}
            </div>
          </div>

          <div className="dosing-media">
            {dosing.mainImage && (
              <div className="dosing-media__item">
                <img src={dosing.mainImage} alt={dosing.title} />
              </div>
            )}
            {dosing.secondaryImage && (
              <div className="dosing-media__item">
                <img src={dosing.secondaryImage} alt="Оборудование дозации Effect" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

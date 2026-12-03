import type { SupportSection as SupportData } from "../../types/content";

interface SupportSectionProps {
  support: SupportData;
}

export function SupportSection({ support }: SupportSectionProps) {
  return (
    <section id="solutions" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Комплексное сопровождение</span>
          <h2 className="section-title">{support.title}</h2>
          {support.subtitle && <p className="section-lead">{support.subtitle}</p>}
        </div>

        <div className="support-grid">
          <div className="support-cards">
            {support.items.map((item) => (
              <article key={item.id} className="support-card">
                <div className="icon-leaf-badge">
                  {item.icon && <img src={item.icon} alt={item.title} />}
                </div>
                <div>
                  <h3 className="support-card__title">{item.title}</h3>
                  <p className="support-card__text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="curved-media-frame">
            {support.image && <img src={support.image} alt={support.title} />}
          </div>
        </div>
      </div>
    </section>
  );
}

import type { SavingsSection as SavingsData } from "../../types/content";

interface SavingsSectionProps {
  savings: SavingsData;
}

export function SavingsSection({ savings }: SavingsSectionProps) {
  return (
    <section id="clean-save" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Экономическая эффективность</span>
          <h2 className="section-title">{savings.title}</h2>
          {savings.subtitle && <p className="section-lead">{savings.subtitle}</p>}
        </div>

        <div className="savings-grid">
          {savings.items.map((item) => (
            <article key={item.id} className="savings-card">
              <div className="icon-leaf-badge">
                {item.icon && <img src={item.icon} alt={item.title} />}
              </div>
              <h3 className="savings-card__title">{item.title}</h3>
              <p className="savings-card__text">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

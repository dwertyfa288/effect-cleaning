import type { SupportSection as SupportData } from "../../types/content";

interface SupportSectionProps {
  support: SupportData;
}

export function SupportSection({ support }: SupportSectionProps) {
  return (
    <section id="solutions" className="section">
      <div className="container support-split">
        <div className="support-photo">
          <img src={support.image} alt={support.title} />
        </div>

        <div>
          <span className="section-eyebrow">Комплексное сопровождение</span>
          <h2 className="section-title">{support.title}</h2>
          <div className="support-list">
            {support.items.map((item, idx) => (
              <div key={item.id || idx} className="support-row">
                <div className="support-row__num">0{idx + 1}</div>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

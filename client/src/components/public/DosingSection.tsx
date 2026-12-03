import type { DosingSection as DosingData } from "../../types/content";

interface DosingSectionProps {
  dosing: DosingData;
}

export function DosingSection({ dosing }: DosingSectionProps) {
  return (
    <section id="mix-sys" className="section section--warm section--curved-top">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Автоматизация расхода</span>
          <h2 className="section-title">{dosing.title}</h2>
          {dosing.subtitle && <p className="section-lead">{dosing.subtitle}</p>}
        </div>

        <div className="dosing-layout">
          <div className="dosing-visuals">
            {dosing.mainImage && (
              <div className="curved-media-frame">
                <img src={dosing.mainImage} alt={dosing.title} />
              </div>
            )}
          </div>

          <div className="dosing-items">
            {dosing.items.map((item) => (
              <article key={item.id} className="dosing-item">
                <div className="dosing-item__icon">
                  {item.icon && <img src={item.icon} alt={item.title} />}
                </div>
                <div>
                  <h3 className="dosing-item__title">{item.title}</h3>
                  <p className="dosing-item__text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

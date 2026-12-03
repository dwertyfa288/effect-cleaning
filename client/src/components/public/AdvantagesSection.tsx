import type { AdvantagesSection as AdvantagesData } from "../../types/content";

interface AdvantagesSectionProps {
  advantages: AdvantagesData;
}

export function AdvantagesSection({ advantages }: AdvantagesSectionProps) {
  const half = Math.ceil(advantages.items.length / 2);
  const leftItems = advantages.items.slice(0, half);
  const rightItems = advantages.items.slice(half);

  return (
    <section id="eff-advant" className="section section--warm section--curved-top">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Преимущества бренда</span>
          <h2 className="section-title">{advantages.title}</h2>
          {advantages.subtitle && <p className="section-lead">{advantages.subtitle}</p>}
        </div>

        <div className="advantages-layout">
          <div className="advantages-col">
            {leftItems.map((item) => (
              <article key={item.id} className="advantage-card">
                <div className="icon-leaf-badge">
                  {item.icon && <img src={item.icon} alt={item.title} />}
                </div>
                <div>
                  <h3 className="advantage-card__title">{item.title}</h3>
                  <p className="advantage-card__text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="advantages-center">
            {advantages.centerImage && (
              <img src={advantages.centerImage} alt="Канистра Effect" />
            )}
          </div>

          <div className="advantages-col">
            {rightItems.map((item) => (
              <article key={item.id} className="advantage-card">
                <div className="icon-leaf-badge">
                  {item.icon && <img src={item.icon} alt={item.title} />}
                </div>
                <div>
                  <h3 className="advantage-card__title">{item.title}</h3>
                  <p className="advantage-card__text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {advantages.testimonial.quote && (
          <div className="testimonial-banner">
            <div className="testimonial-banner__photo">
              {advantages.testimonial.image && (
                <img
                  src={advantages.testimonial.image}
                  alt={advantages.testimonial.author}
                />
              )}
            </div>
            <div>
              <blockquote className="testimonial-banner__quote">
                «{advantages.testimonial.quote}»
              </blockquote>
              <div className="testimonial-banner__author">
                — {advantages.testimonial.author}
              </div>
              {advantages.testimonial.role && (
                <div className="testimonial-banner__role">
                  {advantages.testimonial.role}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

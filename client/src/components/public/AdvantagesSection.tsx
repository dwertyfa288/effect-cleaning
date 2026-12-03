import type { AdvantagesSection as AdvantagesData } from "../../types/content";

interface AdvantagesSectionProps {
  advantages: AdvantagesData;
}

export function AdvantagesSection({ advantages }: AdvantagesSectionProps) {
  const items = advantages.items;

  return (
    <section id="eff-advant" className="section section--warm">
      <div className="container">
        <div className="section-top section-top--narrow">
          <span className="section-eyebrow">Преимущества бренда</span>
          <h2 className="section-title">{advantages.title}</h2>
          <p className="section-lead">{advantages.subtitle}</p>
        </div>

        <div className="bento-grid">
          {items[3] && (
            <article className="bento-card bento-card--featured">
              <div className="bento-card__top">
                <span className="bento-card__index">01 · ПРОИЗВОДСТВО</span>
                <span className="bento-card__icon">
                  <img src={items[3].icon} alt="" />
                </span>
              </div>
              <div>
                <h3>{items[3].title}</h3>
                <p>{items[3].description}</p>
              </div>
            </article>
          )}

          {items[0] && (
            <article className="bento-card bento-card--visual">
              <div>
                <div className="bento-card__top" style={{ marginBottom: 14 }}>
                  <span className="bento-card__index">02 · ДОЗАЦИЯ</span>
                </div>
                <h3>{items[0].title}</h3>
                <p>{items[0].description}</p>
              </div>
              <img
                src={advantages.centerImage}
                alt="Профессиональная химия Effect"
                className="bento-canister"
              />
            </article>
          )}

          {items[1] && (
            <article className="bento-card">
              <div className="bento-card__top">
                <span className="bento-card__index">03</span>
                <span className="bento-card__icon">
                  <img src={items[1].icon} alt="" />
                </span>
              </div>
              <div>
                <h3>{items[1].title}</h3>
                <p>{items[1].description}</p>
              </div>
            </article>
          )}

          {items[2] && (
            <article className="bento-card">
              <div className="bento-card__top">
                <span className="bento-card__index">04</span>
                <span className="bento-card__icon">
                  <img src={items[2].icon} alt="" />
                </span>
              </div>
              <div>
                <h3>{items[2].title}</h3>
                <p>{items[2].description}</p>
              </div>
            </article>
          )}

          {items[4] && (
            <article className="bento-card">
              <div className="bento-card__top">
                <span className="bento-card__index">05</span>
                <span className="bento-card__icon">
                  <img src={items[4].icon} alt="" />
                </span>
              </div>
              <div>
                <h3>{items[4].title}</h3>
                <p>{items[4].description}</p>
              </div>
            </article>
          )}

          {items[5] && (
            <article className="bento-card">
              <div className="bento-card__top">
                <span className="bento-card__index">06</span>
                <span className="bento-card__icon">
                  <img src={items[5].icon} alt="" />
                </span>
              </div>
              <div>
                <h3>{items[5].title}</h3>
                <p>{items[5].description}</p>
              </div>
            </article>
          )}
        </div>

        <div className="testimonial-strip">
          <div className="testimonial-strip__avatar">
            <img
              src={advantages.testimonial.image}
              alt={advantages.testimonial.author}
            />
          </div>
          <div>
            <blockquote className="testimonial-strip__quote">
              «{advantages.testimonial.quote}»
            </blockquote>
            <div className="testimonial-strip__meta">
              <span className="testimonial-strip__author">
                {advantages.testimonial.author}
              </span>
              <span className="testimonial-strip__role">
                — {advantages.testimonial.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

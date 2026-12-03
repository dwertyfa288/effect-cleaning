import { ArrowRight, Sparkles } from "lucide-react";
import type { HeroSection } from "../../types/content";

interface HeroProps {
  hero: HeroSection;
  productCount: number;
  solutionCount: number;
  onOpenInquiry: () => void;
}

export function Hero({ hero, productCount, solutionCount, onOpenInquiry }: HeroProps) {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-banner">
          {hero.image && (
            <img src={hero.image} alt={hero.title} className="hero-banner__bg" />
          )}
          <div className="hero-banner__overlay" />

          <div className="hero-banner__content">
            <span className="hero-badge">
              <Sparkles size={14} />
              {hero.badge}
            </span>
            <h1 className="hero-title">{hero.title}</h1>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <div className="hero-cta-row">
              <a href="#eff-catalog" className="btn-leaf btn-leaf--primary">
                <span>Подобрать средства</span>
                <ArrowRight size={16} />
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn-leaf btn-leaf--outline"
              >
                Запросить прайс-лист
              </button>
            </div>
          </div>

          <div className="hero-banner__aside">
            <div className="hero-highlight-card">
              <span className="hero-highlight-card__label">Полный цикл производства</span>
              <div className="hero-highlight-card__stats">
                <div className="hero-stat">
                  <span className="hero-stat__num">{productCount}</span>
                  <span className="hero-stat__desc">профессиональных средств в каталоге</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__num">{solutionCount}</span>
                  <span className="hero-stat__desc">отраслевых решений для бизнеса</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat__num">7</span>
                  <span className="hero-stat__desc">специализированных линеек Effect</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

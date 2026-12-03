import { ArrowRight } from "lucide-react";
import type { HeroSection } from "../../types/content";

interface HeroProps {
  hero: HeroSection;
  featuredProductImage: string;
  productCount: number;
  solutionCount: number;
  onOpenInquiry: () => void;
}

export function Hero({
  hero,
  featuredProductImage,
  productCount,
  solutionCount,
  onOpenInquiry,
}: HeroProps) {
  const words = hero.title.split(" ");
  const lastWord = words.length > 1 ? words.pop() : "";
  const mainTitle = words.join(" ");

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="hero-kicker">{hero.badge}</span>
          <h1 className="hero-title">
            {mainTitle}{" "}
            {lastWord && <span className="hero-title__accent">{lastWord}</span>}
          </h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

          <div className="hero-actions">
            <a href="#eff-catalog" className="btn btn--primary">
              <span>Подобрать средства</span>
              <ArrowRight size={16} />
            </a>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={onOpenInquiry}
            >
              Запросить прайс-лист
            </button>
          </div>

          <div className="hero-metrics">
            <div>
              <span className="hero-metric__val">
                {productCount}
                <span>+</span>
              </span>
              <span className="hero-metric__lbl">средств в каталоге</span>
            </div>
            <div>
              <span className="hero-metric__val">{solutionCount}</span>
              <span className="hero-metric__lbl">отраслей бизнеса</span>
            </div>
            <div>
              <span className="hero-metric__val">7</span>
              <span className="hero-metric__lbl">линеек Effect</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-stage">
            <div className="hero-stage__arc" />
            <span className="hero-stage__tag">НИИ «РОССА»</span>
            <img
              src={featuredProductImage || hero.image}
              alt={hero.title}
              className="hero-stage__product"
            />
          </div>

          <div className="hero-floating-card">
            <img
              src={hero.image}
              alt="Клининг Effect"
              className="hero-floating-card__img"
              style={{ objectFit: "cover", padding: 0 }}
            />
            <div>
              <div className="hero-floating-card__tag">Полный цикл производства</div>
              <div className="hero-floating-card__title">Концентраты 5 л и 1 л</div>
              <div className="hero-floating-card__sub">
                Собственные рецептуры и тара
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

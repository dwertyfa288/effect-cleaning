import { useState } from "react";
import { Menu, Phone, Settings, X } from "lucide-react";
import type { HeroSection } from "../../types/content";

interface HeaderProps {
  hero: HeroSection;
  onOpenInquiry: () => void;
  onOpenAdmin: () => void;
}

export function Header({ hero, onOpenInquiry, onOpenAdmin }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-top">
          <a href="#top" className="brand-mark">
            <span className="brand-mark__emblem">E</span>
            <span className="brand-mark__text">
              <span className="brand-mark__title">Effect</span>
              <span className="brand-mark__sub">Профессиональная химия</span>
            </span>
          </a>

          <div className="header-actions">
            <a href={`tel:${hero.phone.replace(/[^\d+]/g, "")}`} className="header-phone">
              <Phone size={18} />
              <span>{hero.phone}</span>
            </a>

            <a href="#eff-catalog" className="btn-leaf btn-leaf--primary btn-leaf--hide-mobile">
              Каталог
            </a>

            <button
              type="button"
              onClick={onOpenInquiry}
              className="btn-leaf btn-leaf--dark btn-leaf--hide-mobile"
            >
              Оставить заявку
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="btn-leaf btn-leaf--ghost"
              title="Панель управления сайтом"
            >
              <Settings size={16} />
              <span>Админка</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Открыть меню навигации"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`header-nav-bar ${menuOpen ? "header-nav-bar--open" : ""}`}>
        <div className="container">
          <nav className="header-nav" aria-label="Основная навигация">
            {hero.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="header-nav__link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

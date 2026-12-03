import { useState } from "react";
import { Menu, Phone, Settings, X } from "lucide-react";
import type { HeroSection } from "../../types/content";

interface HeaderProps {
  hero: HeroSection;
  onOpenAdmin: () => void;
  onOpenInquiry: () => void;
}

const COMPACT_NAV = [
  { href: "#eff-advant", label: "Преимущества" },
  { href: "#eff-custom", label: "Решения" },
  { href: "#eff-catalog", label: "Каталог" },
  { href: "#clean-save", label: "Дозация" },
  { href: "#clean-cases", label: "Кейсы" },
  { href: "#clean-mngr", label: "Контакты" },
];

export function Header({ hero, onOpenAdmin, onOpenInquiry }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const telHref = `tel:${hero.phone.replace(/[^\d+]/g, "")}`;

  return (
    <header className="site-header">
      <div className="container header-bar">
        <a href="#top" className="brand-mark">
          <span className="brand-mark__badge">E</span>
          <span className="brand-mark__text">
            <span className="brand-mark__title">EFFECT</span>
            <span className="brand-mark__sub">Профессиональная химия</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Основная навигация">
          {COMPACT_NAV.map((item) => (
            <a key={item.href} href={item.href} className="header-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <a href={telHref} className="header-phone">
            <Phone size={15} color="#FF6900" />
            <span>{hero.phone}</span>
          </a>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={onOpenInquiry}
          >
            Оставить заявку
          </button>

          <button
            type="button"
            className="header-admin-btn"
            onClick={onOpenAdmin}
            title="Админ-панель"
            aria-label="Открыть админ-панель"
          >
            <Settings size={17} />
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Меню"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {COMPACT_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="header-nav__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href={telHref} className="header-nav__link">
            {hero.phone}
          </a>
        </div>
      )}
    </header>
  );
}

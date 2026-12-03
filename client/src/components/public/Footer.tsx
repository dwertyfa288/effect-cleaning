import type { FooterSection as FooterData } from "../../types/content";

interface FooterProps {
  footer: FooterData;
  onOpenAdmin: () => void;
}

export function Footer({ footer, onOpenAdmin }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-heading">{footer.brand}</h3>
            <p className="footer-text">{footer.company}</p>
            <p className="footer-text">{footer.address}</p>
          </div>

          <div>
            <h3 className="footer-heading">Разделы</h3>
            <div className="footer-links">
              <a href="#eff-advant">Почему выбирают Effect?</a>
              <a href="#eff-custom">Готовые решения для бизнеса</a>
              <a href="#eff-catalog">Каталог средств «Effect»</a>
              <a href="#mix-sys">Системы дозации и смешивания</a>
              <a href="#clean-cases">Опыт сотрудничества</a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Контакты</h3>
            <div className="footer-links">
              <a href={`tel:${footer.phone.replace(/[^\d+]/g, "")}`}>{footer.phone}</a>
              <a href={`mailto:${footer.email}`}>{footer.email}</a>
              <a href="#clean-mngr">Региональные менеджеры</a>
              <button
                type="button"
                onClick={onOpenAdmin}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  textAlign: "left",
                  color: "#ff6900",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                Вход в панель администратора →
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>Профессиональная химия для клининга и HoReCa</span>
        </div>
      </div>
    </footer>
  );
}

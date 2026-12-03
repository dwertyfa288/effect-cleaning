import type { FooterSection as FooterData } from "../../types/content";

interface FooterProps {
  footer: FooterData;
  onOpenAdmin: () => void;
}

export function Footer({ footer, onOpenAdmin }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <div className="brand-mark">
            <span className="brand-mark__badge">E</span>
            <span className="brand-mark__text">
              <span className="brand-mark__title" style={{ color: "#FFFFFF" }}>
                EFFECT
              </span>
              <span
                className="brand-mark__sub"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {footer.company}
              </span>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <a
              href={`tel:${footer.phone.replace(/[^\d+]/g, "")}`}
              style={{ fontWeight: 700, fontSize: 16, color: "#FFFFFF" }}
            >
              {footer.phone}
            </a>
            <button
              type="button"
              className="footer-admin-link"
              onClick={onOpenAdmin}
            >
              Админ-панель
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>{footer.address}</span>
        </div>
      </div>
    </footer>
  );
}

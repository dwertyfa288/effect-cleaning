import { Mail, Phone } from "lucide-react";
import type { ManagersSection as ManagersData } from "../../types/content";

interface ManagersSectionProps {
  managers: ManagersData;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function ManagersSection({ managers }: ManagersSectionProps) {
  return (
    <section id="clean-mngr" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Команда Effect</span>
          <h2 className="section-title">{managers.title}</h2>
          {managers.subtitle && <p className="section-lead">{managers.subtitle}</p>}
        </div>

        <div className="managers-grid">
          {managers.items.map((manager) => (
            <article key={manager.id} className="manager-card">
              <div className="manager-card__photo">
                {manager.photo ? (
                  <img src={manager.photo} alt={manager.name} loading="lazy" />
                ) : (
                  <span className="manager-card__initials">
                    {getInitials(manager.name)}
                  </span>
                )}
              </div>

              <div className="manager-card__info">
                <h3 className="manager-card__name">{manager.name}</h3>
                {manager.role && <p className="manager-card__role">{manager.role}</p>}
                {manager.region && (
                  <p className="manager-card__region">{manager.region}</p>
                )}

                {manager.phone && (
                  <div className="manager-card__contact">
                    <Phone size={15} color="#ff6900" />
                    <span>{manager.phone}</span>
                  </div>
                )}

                {manager.email && (
                  <div className="manager-card__contact">
                    <Mail size={15} color="#ff6900" />
                    <a href={`mailto:${manager.email}`}>{manager.email}</a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

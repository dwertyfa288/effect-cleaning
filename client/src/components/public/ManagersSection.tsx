import { Mail, Phone } from "lucide-react";
import type { ManagersSection as ManagersData } from "../../types/content";

interface ManagersSectionProps {
  managers: ManagersData;
}

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "E";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function ManagersSection({ managers }: ManagersSectionProps) {
  return (
    <section id="clean-mngr" className="section">
      <div className="container">
        <div className="section-top section-top--narrow">
          <span className="section-eyebrow">Команда Effect</span>
          <h2 className="section-title">{managers.title}</h2>
          <p className="section-lead">{managers.subtitle}</p>
        </div>

        <div className="managers-grid">
          {managers.items.map((person) => (
            <article key={person.id} className="manager-card">
              <div className="manager-card__photo">
                {person.photo ? (
                  <img src={person.photo} alt={person.name} loading="lazy" />
                ) : (
                  <span className="manager-card__initials">
                    {getInitials(person.name)}
                  </span>
                )}
              </div>

              <div className="manager-card__body">
                <h3 className="manager-card__name">{person.name}</h3>
                <p className="manager-card__role">{person.role}</p>
                {person.region && (
                  <p className="manager-card__region">{person.region}</p>
                )}

                <div className="manager-card__links">
                  {person.phone && (
                    <a href={`tel:${person.phone.replace(/[^\d+]/g, "")}`}>
                      <Phone size={14} color="#FF6900" />
                      <span>{person.phone}</span>
                    </a>
                  )}
                  {person.email && (
                    <a href={`mailto:${person.email}`}>
                      <Mail size={14} color="#FF6900" />
                      <span>{person.email}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

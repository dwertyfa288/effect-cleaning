import { useEffect, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { submitInquiry } from "../../api/client";

interface InquiryFormSectionProps {
  prefillMessage: string;
}

export function InquiryFormSection({ prefillMessage }: InquiryFormSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
    }
  }, [prefillMessage]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus(null);
    setSubmitting(true);
    try {
      await submitInquiry({
        name,
        email,
        phone,
        message,
        source: "Форма обратной связи",
      });
      setStatus({
        kind: "ok",
        text: "Заявка отправлена! Наш менеджер свяжется с вами в ближайшее время.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus({
        kind: "err",
        text: err instanceof Error ? err.message : "Не удалось отправить заявку",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="inquiry-form" className="section" style={{ paddingTop: 20 }}>
      <div className="container">
        <div className="inquiry-card">
          <div className="section-header section-header--center" style={{ marginBottom: 12 }}>
            <span className="section-kicker">Обратная связь</span>
            <h2 className="section-title">Остались вопросы?</h2>
            <p className="section-lead">
              Оставьте контакты — мы подберём оптимальный комплекс средств Effect, рассчитаем экономику и подготовим коммерческое предложение.
            </p>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit}>
            <div className="inquiry-form__row">
              <input
                type="text"
                className="pill-input"
                placeholder="Ваше имя *"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                className="pill-input"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="tel"
                className="pill-input"
                placeholder="Телефон *"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <textarea
              className="pill-textarea"
              placeholder="Ваш вопрос, задача или интересующие средства"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            {status && (
              <div
                className={`inquiry-status ${
                  status.kind === "ok" ? "inquiry-status--ok" : "inquiry-status--err"
                }`}
              >
                {status.text}
              </div>
            )}

            <div className="inquiry-form__footer">
              <span style={{ fontSize: 12.5, color: "#5a5953" }}>
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
              </span>
              <button
                type="submit"
                className="btn-leaf btn-leaf--primary"
                disabled={submitting}
              >
                <Send size={15} />
                <span>{submitting ? "Отправка..." : "Получить предложение"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

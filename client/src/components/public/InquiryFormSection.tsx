import { useEffect, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { submitInquiry } from "../../api/client";

interface InquiryFormSectionProps {
  prefillMessage: string;
}

export function InquiryFormSection({
  prefillMessage,
}: InquiryFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(prefillMessage);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
    }
  }, [prefillMessage]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || (!phone.trim() && !email.trim())) {
      setStatus("err");
      return;
    }
    setSubmitting(true);
    setStatus("idle");
    try {
      await submitInquiry({ name, phone, email, message });
      setStatus("ok");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("err");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="inquiry-form" className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <div className="inquiry-grid">
          <div>
            <span className="section-eyebrow">Быстрый старт</span>
            <h2 className="section-title">Остались вопросы?</h2>
            <p className="section-lead">
              Оставьте заявку — технолог ТМ Effect подберёт оптимальный комплекс
              средств, рассчитает расход концентратов и подготовит коммерческое
              предложение.
            </p>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit}>
            <div className="inquiry-form__row">
              <input
                type="text"
                className="inquiry-input"
                placeholder="Ваше имя *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="tel"
                className="inquiry-input"
                placeholder="Телефон *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div style={{ marginBottom: 14 }}>
              <input
                type="email"
                className="inquiry-input"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <textarea
              className="inquiry-textarea"
              placeholder="Опишите задачу, объект или интересующие средства ТМ Effect..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button
              type="submit"
              className="btn btn--primary"
              disabled={submitting}
              style={{ width: "100%" }}
            >
              <Send size={15} />
              <span>{submitting ? "Отправка..." : "Отправить запрос"}</span>
            </button>

            {status === "ok" && (
              <div className="inquiry-status inquiry-status--ok">
                Запрос принят! Менеджер свяжется с вами в ближайшее время.
              </div>
            )}
            {status === "err" && (
              <div className="inquiry-status inquiry-status--err">
                Пожалуйста, укажите имя и телефон или e-mail для связи.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

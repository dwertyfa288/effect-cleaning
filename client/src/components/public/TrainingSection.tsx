import type { TrainingSection as TrainingData } from "../../types/content";

interface TrainingSectionProps {
  training: TrainingData;
  onOpenInquiry: () => void;
}

export function TrainingSection({ training, onOpenInquiry }: TrainingSectionProps) {
  return (
    <section id="prof-edu" className="section">
      <div className="container">
        <div className="training-layout">
          <div className="training-body">
            <span className="section-kicker">Экспертиза технологов</span>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              {training.title}
            </h2>
            {training.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <div style={{ marginTop: 8 }}>
              <button
                type="button"
                className="btn-leaf btn-leaf--primary"
                onClick={onOpenInquiry}
              >
                Записаться на тренинг
              </button>
            </div>
          </div>

          <div className="curved-media-frame">
            {training.image && <img src={training.image} alt={training.title} />}
          </div>
        </div>
      </div>
    </section>
  );
}

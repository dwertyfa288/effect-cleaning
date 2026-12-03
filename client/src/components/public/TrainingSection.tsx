import { ArrowRight } from "lucide-react";
import type { TrainingSection as TrainingData } from "../../types/content";

interface TrainingSectionProps {
  training: TrainingData;
  onOpenInquiry: () => void;
}

export function TrainingSection({
  training,
  onOpenInquiry,
}: TrainingSectionProps) {
  return (
    <section id="prof-edu" className="section">
      <div className="container training-split">
        <div className="training-body">
          <span className="section-eyebrow">Технологическая поддержка</span>
          <h2 className="section-title" style={{ marginBottom: 24 }}>
            {training.title}
          </h2>
          {training.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
          <button
            type="button"
            className="btn btn--primary"
            style={{ marginTop: 12 }}
            onClick={onOpenInquiry}
          >
            <span>Записаться на тренинг</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="training-photo">
          <img src={training.image} alt={training.title} />
        </div>
      </div>
    </section>
  );
}

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Product } from "../../types/content";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestProduct: (productName: string) => void;
}

export function ProductModal({ product, onClose, onRequestProduct }: ProductModalProps) {
  useEffect(() => {
    if (!product) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          <X size={20} />
        </button>

        <div style={{ marginBottom: 22 }}>
          <span className="product-card__line">{product.line}</span>
          <h3 style={{ margin: "10px 0 0", fontSize: 28, fontWeight: 900 }}>
            {product.name}
          </h3>
        </div>

        <div className="product-modal-grid">
          <div className="product-modal-img">
            {(product.detailImage || product.image) && (
              <img src={product.detailImage || product.image} alt={product.name} />
            )}
          </div>

          <div className="product-modal-specs">
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65 }}>
              {product.fullDescription || product.shortDescription}
            </p>

            {product.composition && (
              <div className="spec-block">
                <div className="spec-block__label">Состав</div>
                <div className="spec-block__value">{product.composition}</div>
              </div>
            )}

            {product.concentration && (
              <div className="spec-block">
                <div className="spec-block__label">Концентрация рабочего состава</div>
                <div className="spec-block__value">{product.concentration}</div>
              </div>
            )}

            {product.packaging && (
              <div className="spec-block">
                <div className="spec-block__label">Фасовка</div>
                <div className="spec-block__value">{product.packaging}</div>
              </div>
            )}

            <div style={{ marginTop: 8 }}>
              <button
                type="button"
                className="btn-leaf btn-leaf--primary"
                onClick={() => {
                  onClose();
                  onRequestProduct(product.name);
                }}
              >
                Запросить коммерческое предложение
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Product } from "../../types/content";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestProduct: (productName: string) => void;
}

export function ProductModal({
  product,
  onClose,
  onRequestProduct,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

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
          aria-label="Закрыть"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="modal-body">
          <div className="modal-media">
            <img
              src={product.detailImage || product.image}
              alt={product.name}
            />
          </div>

          <div className="modal-info">
            {product.line && (
              <span className="hero-kicker" style={{ marginBottom: 8 }}>
                Линейка {product.line}
              </span>
            )}
            <h3>{product.name}</h3>
            {product.shortDescription && (
              <p className="modal-info__short">{product.shortDescription}</p>
            )}
            <div className="modal-info__full">
              {product.fullDescription || product.shortDescription}
            </div>

            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                onClose();
                onRequestProduct(product.name);
              }}
            >
              Запросить цену и образцы
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

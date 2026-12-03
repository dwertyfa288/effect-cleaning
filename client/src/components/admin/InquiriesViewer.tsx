import { Trash2 } from "lucide-react";
import { deleteInquiry } from "../../api/client";
import type { Inquiry } from "../../types/content";

interface InquiriesViewerProps {
  inquiries: Inquiry[];
  onRefresh: () => Promise<void>;
  onToast: (message: string) => void;
}

export function InquiriesViewer({
  inquiries,
  onRefresh,
  onToast,
}: InquiriesViewerProps) {
  const handleDelete = async (id: string) => {
    try {
      await deleteInquiry(id);
      await onRefresh();
      onToast("Заявка удалена");
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Ошибка удаления");
    }
  };

  if (inquiries.length === 0) {
    return (
      <div className="admin-card" style={{ textAlign: "center", padding: 48 }}>
        <p style={{ margin: 0, color: "#5a5953" }}>
          Пока нет входящих заявок с сайта.
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {inquiries.map((item) => (
        <div
          key={item.id}
          className="admin-card"
          style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 16 }}>{item.name}</strong>
              <span className="product-card__line">{item.source}</span>
              <span style={{ fontSize: 12.5, color: "#5a5953" }}>
                {new Date(item.createdAt).toLocaleString("ru-RU")}
              </span>
            </div>
            <div style={{ fontSize: 14 }}>
              Телефон: <strong>{item.phone}</strong>
              {item.email ? ` • E-mail: ${item.email}` : ""}
            </div>
            {item.message && (
              <p style={{ margin: "4px 0 0", fontSize: 14, color: "#5a5953" }}>
                {item.message}
              </p>
            )}
          </div>

          <button
            type="button"
            className="admin-btn-sm admin-btn-sm--danger"
            onClick={() => handleDelete(item.id)}
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

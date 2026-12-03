import { useRef, useState, type ChangeEvent } from "react";
import { Image as ImageIcon, Trash2, Upload } from "lucide-react";
import { uploadImageFile } from "../../api/client";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  contain?: boolean;
}

export function ImageUploader({ label, value, onChange, contain }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setError("");
    setUploading(true);
    try {
      const url = await uploadImageFile(file);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка загрузки файла");
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div className="admin-field">
      <label>{label}</label>
      <div className="admin-uploader">
        <div className="admin-uploader__preview">
          {value ? (
            <img
              src={value}
              alt={label}
              style={{ objectFit: contain ? "contain" : "cover" }}
            />
          ) : (
            <ImageIcon size={28} color="#9c938c" />
          )}
        </div>

        <div className="admin-uploader__controls">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              style={{ display: "none" }}
            />
            <button
              type="button"
              className="admin-btn-sm admin-btn-sm--primary"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={14} />
              <span>{uploading ? "Загрузка..." : "Загрузить фото"}</span>
            </button>

            {value && (
              <button
                type="button"
                className="admin-btn-sm admin-btn-sm--danger"
                onClick={() => onChange("")}
              >
                <Trash2 size={14} />
                <span>Убрать</span>
              </button>
            )}
          </div>

          <input
            type="text"
            className="admin-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/uploads/... или URL изображения"
          />

          {error && <span style={{ color: "#b42318", fontSize: 12.5 }}>{error}</span>}
        </div>
      </div>
    </div>
  );
}

import { useState, type FormEvent } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { loginAdmin } from "../../api/client";

interface AdminLoginProps {
  onSuccess: () => void;
  onBackToSite: () => void;
}

export function AdminLogin({ onSuccess, onBackToSite }: AdminLoginProps) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginAdmin(username, password);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка входа");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="brand-mark__emblem">E</span>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>
              Админ-панель Effect
            </h1>
            <p style={{ margin: "2px 0 0", fontSize: 13, color: "#5a5953" }}>
              Управление товарами, фото и контентом
            </p>
          </div>
        </div>

        <div className="admin-field">
          <label htmlFor="admin-login-user">Логин</label>
          <input
            id="admin-login-user"
            type="text"
            className="admin-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="admin-field">
          <label htmlFor="admin-login-pass">Пароль</label>
          <input
            id="admin-login-pass"
            type="password"
            className="admin-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Введите пароль"
            required
          />
        </div>

        <div
          style={{
            padding: "10px 14px",
            borderRadius: "12px 4px 12px 4px",
            background: "#fff1e7",
            fontSize: 12.5,
            color: "#5a5953",
          }}
        >
          Доступ по умолчанию: логин <strong>admin</strong>, пароль{" "}
          <strong>effect2026</strong>
        </div>

        {error && <div className="inquiry-status inquiry-status--err">{error}</div>}

        <button
          type="submit"
          className="btn-leaf btn-leaf--primary"
          disabled={loading}
        >
          <Lock size={15} />
          <span>{loading ? "Вход..." : "Войти в панель"}</span>
        </button>

        <button
          type="button"
          className="admin-btn-sm"
          onClick={onBackToSite}
        >
          <ArrowLeft size={14} />
          <span>Вернуться на сайт</span>
        </button>
      </form>
    </div>
  );
}

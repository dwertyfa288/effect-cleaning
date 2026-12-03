import { useCallback, useEffect, useState } from "react";
import {
  Briefcase,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  LogOut,
  Mail,
  Package,
  Users,
} from "lucide-react";
import {
  checkAdminSession,
  fetchInquiries,
  setStoredToken,
} from "../../api/client";
import type { Inquiry, SiteContent } from "../../types/content";
import { AdminLogin } from "./AdminLogin";
import { CasesEditor } from "./CasesEditor";
import { InquiriesViewer } from "./InquiriesViewer";
import { ManagersEditor } from "./ManagersEditor";
import { MediaAndSectionsEditor } from "./MediaAndSectionsEditor";
import { ProductsManager } from "./ProductsManager";
import { SolutionsEditor } from "./SolutionsEditor";

type AdminTab =
  | "products"
  | "managers"
  | "solutions"
  | "cases"
  | "media"
  | "inquiries";

interface AdminAppProps {
  content: SiteContent;
  onRefreshContent: () => Promise<void>;
  onBackToSite: () => void;
}

export function AdminApp({
  content,
  onRefreshContent,
  onBackToSite,
}: AdminAppProps) {
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [tab, setTab] = useState<AdminTab>("products");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [toast, setToast] = useState("");

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }, []);

  const loadInquiries = useCallback(async () => {
    try {
      const list = await fetchInquiries();
      setInquiries(list);
    } catch {
      setInquiries([]);
    }
  }, []);

  useEffect(() => {
    checkAdminSession().then((ok) => {
      setAuthorized(ok);
      if (ok) {
        loadInquiries();
      }
    });
  }, [loadInquiries]);

  if (authorized === null) {
    return (
      <div className="admin-login-page">
        <p>Проверка сессии...</p>
      </div>
    );
  }

  if (!authorized) {
    return (
      <AdminLogin
        onSuccess={() => {
          setAuthorized(true);
          loadInquiries();
        }}
        onBackToSite={onBackToSite}
      />
    );
  }

  const handleLogout = () => {
    setStoredToken(null);
    setAuthorized(false);
  };

  const tabTitles: Record<AdminTab, string> = {
    products: "Управление продукцией",
    managers: "Менеджеры и портреты",
    solutions: "Готовые решения для бизнеса",
    cases: "Кейсы и опыт сотрудничества",
    media: "Изображения и тексты сайта",
    inquiries: "Заявки с сайта",
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <span className="brand-mark__emblem">E</span>
          <div>
            <div style={{ fontWeight: 900, fontSize: 17 }}>Effect CMS</div>
            <div style={{ fontSize: 11.5, opacity: 0.7 }}>Панель администратора</div>
          </div>
        </div>

        <nav className="admin-nav">
          <button
            type="button"
            className={`admin-nav-btn ${tab === "products" ? "admin-nav-btn--active" : ""}`}
            onClick={() => setTab("products")}
          >
            <span className="admin-nav-btn__left">
              <Package size={17} />
              <span>Продукция</span>
            </span>
            <span className="admin-badge">{content.catalog.products.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${tab === "managers" ? "admin-nav-btn--active" : ""}`}
            onClick={() => setTab("managers")}
          >
            <span className="admin-nav-btn__left">
              <Users size={17} />
              <span>Менеджеры</span>
            </span>
            <span className="admin-badge">{content.managers.items.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${tab === "solutions" ? "admin-nav-btn--active" : ""}`}
            onClick={() => setTab("solutions")}
          >
            <span className="admin-nav-btn__left">
              <Briefcase size={17} />
              <span>Решения</span>
            </span>
            <span className="admin-badge">{content.solutions.items.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${tab === "cases" ? "admin-nav-btn--active" : ""}`}
            onClick={() => setTab("cases")}
          >
            <span className="admin-nav-btn__left">
              <Layers size={17} />
              <span>Кейсы</span>
            </span>
            <span className="admin-badge">{content.cases.items.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${tab === "media" ? "admin-nav-btn--active" : ""}`}
            onClick={() => setTab("media")}
          >
            <span className="admin-nav-btn__left">
              <ImageIcon size={17} />
              <span>Все фото и тексты</span>
            </span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${tab === "inquiries" ? "admin-nav-btn--active" : ""}`}
            onClick={() => {
              setTab("inquiries");
              loadInquiries();
            }}
          >
            <span className="admin-nav-btn__left">
              <Mail size={17} />
              <span>Заявки</span>
            </span>
            <span className="admin-badge">{inquiries.length}</span>
          </button>
        </nav>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button
            type="button"
            className="admin-nav-btn"
            onClick={onBackToSite}
          >
            <span className="admin-nav-btn__left">
              <ExternalLink size={16} />
              <span>Открыть сайт</span>
            </span>
          </button>
          <button
            type="button"
            className="admin-nav-btn"
            onClick={handleLogout}
          >
            <span className="admin-nav-btn__left">
              <LogOut size={16} />
              <span>Выйти</span>
            </span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <h1>{tabTitles[tab]}</h1>
          <button
            type="button"
            className="btn-leaf btn-leaf--outline"
            onClick={onBackToSite}
          >
            <ExternalLink size={15} />
            <span>Посмотреть на сайте</span>
          </button>
        </div>

        {tab === "products" && (
          <ProductsManager
            products={content.catalog.products}
            filters={content.catalog.filters}
            onRefresh={onRefreshContent}
            onToast={showToast}
          />
        )}

        {tab === "managers" && (
          <ManagersEditor
            managers={content.managers.items}
            onRefresh={onRefreshContent}
            onToast={showToast}
          />
        )}

        {tab === "solutions" && (
          <SolutionsEditor
            solutions={content.solutions.items}
            onRefresh={onRefreshContent}
            onToast={showToast}
          />
        )}

        {tab === "cases" && (
          <CasesEditor
            content={content}
            onRefresh={onRefreshContent}
            onToast={showToast}
          />
        )}

        {tab === "media" && (
          <MediaAndSectionsEditor
            content={content}
            onRefresh={onRefreshContent}
            onToast={showToast}
          />
        )}

        {tab === "inquiries" && (
          <InquiriesViewer
            inquiries={inquiries}
            onRefresh={loadInquiries}
            onToast={showToast}
          />
        )}
      </main>

      {toast && <div className="admin-toast">{toast}</div>}
    </div>
  );
}

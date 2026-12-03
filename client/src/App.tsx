import { useCallback, useEffect, useState } from "react";
import { fetchSiteContent } from "./api/client";
import { AdminApp } from "./components/admin/AdminApp";
import { AdvantagesSection } from "./components/public/AdvantagesSection";
import { CasesSection } from "./components/public/CasesSection";
import { CatalogSection } from "./components/public/CatalogSection";
import { Footer } from "./components/public/Footer";
import { Header } from "./components/public/Header";
import { Hero } from "./components/public/Hero";
import { InquiryFormSection } from "./components/public/InquiryFormSection";
import { ManagersSection } from "./components/public/ManagersSection";
import { ProductModal } from "./components/public/ProductModal";
import { SavingsSection } from "./components/public/SavingsSection";
import { SolutionsSection } from "./components/public/SolutionsSection";
import { SupportSection } from "./components/public/SupportSection";
import { TrainingSection } from "./components/public/TrainingSection";
import type { Product, SiteContent } from "./types/content";

function isAdminPath(): boolean {
  return window.location.pathname.startsWith("/admin");
}

export function App() {
  const [adminMode, setAdminMode] = useState(isAdminPath);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loadError, setLoadError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState("");

  const loadContent = useCallback(async () => {
    try {
      const data = await fetchSiteContent();
      setContent(data);
      setLoadError("");
    } catch {
      setLoadError("Не удалось загрузить данные сайта. Проверьте подключение к серверу.");
    }
  }, []);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  useEffect(() => {
    const onPopState = () => setAdminMode(isAdminPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openAdmin = () => {
    window.history.pushState({}, "", "/admin");
    setAdminMode(true);
    window.scrollTo({ top: 0 });
  };

  const openPublicSite = () => {
    window.history.pushState({}, "", "/");
    setAdminMode(false);
    void loadContent();
    window.scrollTo({ top: 0 });
  };

  const scrollToInquiry = (prefill = "") => {
    if (prefill) {
      setInquiryPrefill(prefill);
    }
    const el = document.getElementById("inquiry-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const selectProductById = (productId: string) => {
    if (!content) return;
    const found = content.catalog.products.find((p) => p.id === productId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  if (adminMode) {
    if (!content) {
      return (
        <div className="container" style={{ padding: "120px 24px", textAlign: "center" }}>
          <p className="section-lead" style={{ margin: "0 auto" }}>
            Загрузка админ-панели...
          </p>
        </div>
      );
    }
    return (
      <AdminApp
        content={content}
        onRefreshContent={loadContent}
        onBackToSite={openPublicSite}
      />
    );
  }

  if (loadError) {
    return (
      <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
        <h2 className="section-title">Ошибка загрузки</h2>
        <p className="section-lead" style={{ margin: "12px auto 24px" }}>
          {loadError}
        </p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => void loadContent()}
        >
          Повторить
        </button>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="container" style={{ padding: "120px 24px", textAlign: "center" }}>
        <p className="section-lead" style={{ margin: "0 auto" }}>
          Загрузка каталога Effect...
        </p>
      </div>
    );
  }

  return (
    <>
      <Header
        hero={content.hero}
        onOpenAdmin={openAdmin}
        onOpenInquiry={() => scrollToInquiry()}
      />

      <main>
        <Hero
          hero={content.hero}
          featuredProductImage={content.advantages.centerImage}
          productCount={content.catalog.products.length}
          solutionCount={content.solutions.items.length}
          onOpenInquiry={() => scrollToInquiry()}
        />

        <SupportSection support={content.support} />
        <AdvantagesSection advantages={content.advantages} />
        <SolutionsSection
          solutions={content.solutions}
          onSelectProductById={selectProductById}
          onOpenInquiry={() => scrollToInquiry()}
        />
        <CatalogSection
          catalog={content.catalog}
          onSelectProduct={setSelectedProduct}
        />
        <SavingsSection savings={content.savings} dosing={content.dosing} />
        <TrainingSection
          training={content.training}
          onOpenInquiry={() =>
            scrollToInquiry("Интересует обучение сотрудников по применению продукции Effect")
          }
        />
        <CasesSection cases={content.cases} />
        <ManagersSection managers={content.managers} />
        <InquiryFormSection prefillMessage={inquiryPrefill} />
      </main>

      <Footer footer={content.footer} onOpenAdmin={openAdmin} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestProduct={(name) =>
          scrollToInquiry(`Интересует продукция: ${name}. Прошу направить прайс-лист и условия поставки.`)
        }
      />
    </>
  );
}

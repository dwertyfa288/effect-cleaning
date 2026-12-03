import { useCallback, useEffect, useState } from "react";
import { fetchSiteContent } from "./api/client";
import { AdminApp } from "./components/admin/AdminApp";
import { AdvantagesSection } from "./components/public/AdvantagesSection";
import { CasesSection } from "./components/public/CasesSection";
import { CatalogSection } from "./components/public/CatalogSection";
import { DosingSection } from "./components/public/DosingSection";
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
  const [content, setContent] = useState<SiteContent | null>(null);
  const [error, setError] = useState("");
  const [adminMode, setAdminMode] = useState<boolean>(isAdminPath);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState("");

  const loadContent = useCallback(async () => {
    try {
      const data = await fetchSiteContent();
      setContent(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось загрузить данные");
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  useEffect(() => {
    const onPopState = () => setAdminMode(isAdminPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setAdminMode(path.startsWith("/admin"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToInquiry = (prefill = "") => {
    if (prefill) {
      setInquiryPrefill(`Интересует средство: ${prefill}`);
    }
    const target = document.getElementById("inquiry-form");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectProductById = (productId: string) => {
    if (!content) {
      return;
    }
    const found = content.catalog.products.find((p) => p.id === productId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  if (error) {
    return (
      <div style={{ padding: 48, textAlign: "center" }}>
        <h2>Ошибка загрузки данных</h2>
        <p>{error}</p>
        <button type="button" className="btn-leaf btn-leaf--primary" onClick={loadContent}>
          Повторить
        </button>
      </div>
    );
  }

  if (!content) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff1e7",
          fontWeight: 700,
        }}
      >
        Загрузка каталога Effect...
      </div>
    );
  }

  if (adminMode) {
    return (
      <AdminApp
        content={content}
        onRefreshContent={loadContent}
        onBackToSite={() => navigateTo("/")}
      />
    );
  }

  return (
    <>
      <Header
        hero={content.hero}
        onOpenInquiry={() => scrollToInquiry()}
        onOpenAdmin={() => navigateTo("/admin")}
      />

      <main>
        <Hero
          hero={content.hero}
          productCount={content.catalog.products.length}
          solutionCount={content.solutions.items.length}
          onOpenInquiry={() => scrollToInquiry()}
        />

        <SupportSection support={content.support} />
        <AdvantagesSection advantages={content.advantages} />
        <SolutionsSection
          solutions={content.solutions}
          onSelectProductId={handleSelectProductById}
          onOpenInquiry={() => scrollToInquiry()}
        />
        <CatalogSection
          catalog={content.catalog}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
        />
        <SavingsSection savings={content.savings} />
        <DosingSection dosing={content.dosing} />
        <TrainingSection
          training={content.training}
          onOpenInquiry={() => scrollToInquiry("Запись на обучение персонала")}
        />
        <CasesSection
          cases={content.cases}
          onOpenInquiry={() => scrollToInquiry()}
        />
        <ManagersSection managers={content.managers} />
        <InquiryFormSection prefillMessage={inquiryPrefill} />
      </main>

      <Footer
        footer={content.footer}
        onOpenAdmin={() => navigateTo("/admin")}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestProduct={(name) => scrollToInquiry(name)}
      />
    </>
  );
}

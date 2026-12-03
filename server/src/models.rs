use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct NavItem {
    pub href: String,
    pub label: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HeroSection {
    pub title: String,
    pub subtitle: String,
    pub image: String,
    pub badge: String,
    pub phone: String,
    pub email: String,
    pub nav: Vec<NavItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FeatureItem {
    pub id: String,
    pub icon: String,
    pub title: String,
    pub description: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SupportSection {
    pub title: String,
    pub subtitle: String,
    pub image: String,
    pub items: Vec<FeatureItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Testimonial {
    pub quote: String,
    pub author: String,
    pub role: String,
    pub image: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AdvantagesSection {
    pub title: String,
    pub subtitle: String,
    pub center_image: String,
    pub items: Vec<FeatureItem>,
    pub testimonial: Testimonial,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SolutionProductRef {
    pub product_id: String,
    pub image: String,
    pub name: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BusinessSolution {
    pub id: String,
    pub name: String,
    pub description: String,
    pub image: String,
    pub products: Vec<SolutionProductRef>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SolutionsSection {
    pub title: String,
    pub subtitle: String,
    pub items: Vec<BusinessSolution>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FilterOption {
    pub id: String,
    pub label: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CatalogFilters {
    pub dirt_types: Vec<FilterOption>,
    pub surfaces: Vec<FilterOption>,
    pub ph_levels: Vec<FilterOption>,
    pub lines: Vec<FilterOption>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Product {
    pub id: String,
    pub name: String,
    pub line: String,
    pub short_description: String,
    pub full_description: String,
    pub composition: String,
    pub concentration: String,
    pub packaging: String,
    pub image: String,
    pub detail_image: String,
    pub dirt_type_ids: Vec<String>,
    pub surface_ids: Vec<String>,
    pub ph_ids: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CatalogSection {
    pub title: String,
    pub subtitle: String,
    pub filters: CatalogFilters,
    pub products: Vec<Product>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SavingsSection {
    pub title: String,
    pub subtitle: String,
    pub items: Vec<FeatureItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DosingSection {
    pub title: String,
    pub subtitle: String,
    pub main_image: String,
    pub secondary_image: String,
    pub items: Vec<FeatureItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TrainingSection {
    pub title: String,
    pub paragraphs: Vec<String>,
    pub points: Vec<String>,
    pub image: String,
    pub icon: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CaseItem {
    pub id: String,
    pub title: String,
    pub place: String,
    pub surface: String,
    pub products: String,
    pub text: String,
    pub image: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CasesSection {
    pub title: String,
    pub subtitle: String,
    pub items: Vec<CaseItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Manager {
    pub id: String,
    pub name: String,
    pub role: String,
    pub region: String,
    pub phone: String,
    pub email: String,
    pub photo: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ManagersSection {
    pub title: String,
    pub subtitle: String,
    pub items: Vec<Manager>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FooterSection {
    pub company: String,
    pub brand: String,
    pub phone: String,
    pub email: String,
    pub address: String,
    pub copyright: String,
    pub logo: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SiteContent {
    pub hero: HeroSection,
    pub support: SupportSection,
    pub advantages: AdvantagesSection,
    pub solutions: SolutionsSection,
    pub catalog: CatalogSection,
    pub savings: SavingsSection,
    pub dosing: DosingSection,
    pub training: TrainingSection,
    pub cases: CasesSection,
    pub managers: ManagersSection,
    pub footer: FooterSection,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Inquiry {
    pub id: String,
    pub name: String,
    pub email: String,
    pub phone: String,
    pub company: String,
    pub message: String,
    pub source: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct NewInquiryRequest {
    pub name: String,
    pub email: String,
    pub phone: String,
    #[serde(default)]
    pub company: String,
    #[serde(default)]
    pub message: String,
    #[serde(default)]
    pub source: String,
}

#[derive(Debug, Deserialize)]
pub struct LoginRequest {
    pub username: String,
    pub password: String,
}

#[derive(Debug, Serialize)]
pub struct LoginResponse {
    pub token: String,
    pub username: String,
}

#[derive(Debug, Serialize)]
pub struct UploadResponse {
    pub url: String,
}

export interface NavItem {
  href: string;
  label: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  phone: string;
  email: string;
  nav: NavItem[];
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface SupportSection {
  title: string;
  subtitle: string;
  image: string;
  items: FeatureItem[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
}

export interface AdvantagesSection {
  title: string;
  subtitle: string;
  centerImage: string;
  items: FeatureItem[];
  testimonial: Testimonial;
}

export interface SolutionProductRef {
  productId: string;
  image: string;
  name: string;
}

export interface BusinessSolution {
  id: string;
  name: string;
  description: string;
  image: string;
  products: SolutionProductRef[];
}

export interface SolutionsSection {
  title: string;
  subtitle: string;
  items: BusinessSolution[];
}

export interface FilterOption {
  id: string;
  label: string;
}

export interface CatalogFilters {
  dirtTypes: FilterOption[];
  surfaces: FilterOption[];
  phLevels: FilterOption[];
  lines: FilterOption[];
}

export interface Product {
  id: string;
  name: string;
  line: string;
  shortDescription: string;
  fullDescription: string;
  composition: string;
  concentration: string;
  packaging: string;
  image: string;
  detailImage: string;
  dirtTypeIds: string[];
  surfaceIds: string[];
  phIds: string[];
}

export interface CatalogSection {
  title: string;
  subtitle: string;
  filters: CatalogFilters;
  products: Product[];
}

export interface SavingsSection {
  title: string;
  subtitle: string;
  items: FeatureItem[];
}

export interface DosingSection {
  title: string;
  subtitle: string;
  mainImage: string;
  secondaryImage: string;
  items: FeatureItem[];
}

export interface TrainingSection {
  title: string;
  paragraphs: string[];
  points: string[];
  image: string;
  icon: string;
}

export interface CaseItem {
  id: string;
  title: string;
  place: string;
  surface: string;
  products: string;
  text: string;
  image: string;
}

export interface CasesSection {
  title: string;
  subtitle: string;
  items: CaseItem[];
}

export interface Manager {
  id: string;
  name: string;
  role: string;
  region: string;
  phone: string;
  email: string;
  photo: string;
}

export interface ManagersSection {
  title: string;
  subtitle: string;
  items: Manager[];
}

export interface FooterSection {
  company: string;
  brand: string;
  phone: string;
  email: string;
  address: string;
  copyright: string;
  logo: string;
}

export interface SiteContent {
  hero: HeroSection;
  support: SupportSection;
  advantages: AdvantagesSection;
  solutions: SolutionsSection;
  catalog: CatalogSection;
  savings: SavingsSection;
  dosing: DosingSection;
  training: TrainingSection;
  cases: CasesSection;
  managers: ManagersSection;
  footer: FooterSection;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  source: string;
  createdAt: string;
}

export interface NewInquiryPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message?: string;
  source?: string;
}

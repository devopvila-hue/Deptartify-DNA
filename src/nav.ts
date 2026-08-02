import type { ComponentType, LazyExoticComponent } from 'react';
import { lazy } from 'react';
import { OverviewPage } from './pages/OverviewPage';
import { BrandPage } from './pages/BrandPage';
import { LogoPage } from './pages/LogoPage';
import { ColorsPage } from './pages/ColorsPage';
import { TypographyPage } from './pages/TypographyPage';
import { IconographyPage } from './pages/IconographyPage';
import { ImageryPage } from './pages/ImageryPage';
import { MotionPage } from './pages/MotionPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { ButtonsPage } from './pages/ButtonsPage';
import { FormsPage } from './pages/FormsPage';
import { CardsPage } from './pages/CardsPage';
import { NavigationPage } from './pages/NavigationPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { VoicePage } from './pages/VoicePage';
import { WritingPage } from './pages/WritingPage';
import { ProductPage } from './pages/ProductPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { SecurityPage } from './pages/SecurityPage';
import { QaPage } from './pages/QaPage';
import { CompanyPage } from './pages/CompanyPage';
import { PressKitPage } from './pages/PressKitPage';
import { ChangelogPage } from './pages/ChangelogPage';

export interface NavEntry {
  path: string;
  label: string;
  component: ComponentType | LazyExoticComponent<ComponentType>;
  children?: { path: string; label: string; component?: ComponentType | LazyExoticComponent<ComponentType> }[];
}

export interface NavGroup {
  label: string;
  entries: NavEntry[];
}

const lazyPage = (loader: () => Promise<{ default: ComponentType }>) =>
  lazy(loader);

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    entries: [
      { path: '/overview', label: 'Introduction', component: OverviewPage },
    ],
  },
  {
    label: 'Brand',
    entries: [
      {
        path: '/brand',
        label: 'Brand system',
        component: BrandPage,
        children: [
          { path: '/brand/logo', label: 'Logo', component: lazyPage(() => import('./pages/LogoPage').then((m) => ({ default: m.LogoPage }))) },
          { path: '/brand/colors', label: 'Colors', component: lazyPage(() => import('./pages/ColorsPage').then((m) => ({ default: m.ColorsPage }))) },
          { path: '/brand/typography', label: 'Typography', component: lazyPage(() => import('./pages/TypographyPage').then((m) => ({ default: m.TypographyPage }))) },
          { path: '/brand/iconography', label: 'Iconography', component: lazyPage(() => import('./pages/IconographyPage').then((m) => ({ default: m.IconographyPage }))) },
          { path: '/brand/imagery', label: 'Imagery', component: lazyPage(() => import('./pages/ImageryPage').then((m) => ({ default: m.ImageryPage }))) },
          { path: '/brand/motion', label: 'Motion', component: lazyPage(() => import('./pages/MotionPage').then((m) => ({ default: m.MotionPage }))) },
          { path: '/brand/premium-glass', label: 'Premium Glass', component: lazyPage(() => import('./pages/PremiumGlassPage').then((m) => ({ default: m.PremiumGlassPage }))) },
        ],
      },
    ],
  },
  {
    label: 'Design System',
    entries: [
      {
        path: '/design-system',
        label: 'Design system',
        component: DesignSystemPage,
        children: [
          { path: '/design-system/buttons', label: 'Buttons', component: lazyPage(() => import('./pages/ButtonsPage').then((m) => ({ default: m.ButtonsPage }))) },
          { path: '/design-system/forms', label: 'Forms', component: lazyPage(() => import('./pages/FormsPage').then((m) => ({ default: m.FormsPage }))) },
          { path: '/design-system/cards', label: 'Cards', component: lazyPage(() => import('./pages/CardsPage').then((m) => ({ default: m.CardsPage }))) },
          { path: '/design-system/navigation', label: 'Navigation', component: lazyPage(() => import('./pages/NavigationPage').then((m) => ({ default: m.NavigationPage }))) },
          { path: '/design-system/feedback', label: 'Feedback', component: lazyPage(() => import('./pages/FeedbackPage').then((m) => ({ default: m.FeedbackPage }))) },
          { path: '/design-system/components', label: 'Components', component: lazyPage(() => import('./pages/ComponentsPage').then((m) => ({ default: m.ComponentsPage }))) },
          { path: '/design-system/tokens', label: 'Tokens', component: lazyPage(() => import('./pages/TokensPage').then((m) => ({ default: m.TokensPage }))) },
          { path: '/design-system/layouts', label: 'Layouts', component: lazyPage(() => import('./pages/LayoutsPage').then((m) => ({ default: m.LayoutsPage }))) },
          { path: '/design-system/accessibility', label: 'Accessibility', component: lazyPage(() => import('./pages/AccessibilityPage').then((m) => ({ default: m.AccessibilityPage }))) },
        ],
      },
    ],
  },
  {
    label: 'Voice',
    entries: [
      { path: '/voice', label: 'Voice & tone', component: VoicePage },
      { path: '/writing', label: 'Writing guide', component: WritingPage },
    ],
  },
  {
    label: 'Product',
    entries: [
      { path: '/product', label: 'Product', component: ProductPage },
      { path: '/architecture', label: 'Architecture', component: ArchitecturePage },
      { path: '/security', label: 'Security', component: SecurityPage },
      { path: '/qa', label: 'QA & stability', component: QaPage },
    ],
  },
  {
    label: 'Company',
    entries: [
      { path: '/company', label: 'Company', component: CompanyPage },
      { path: '/press-kit', label: 'Press kit', component: PressKitPage },
      { path: '/changelog', label: 'Changelog', component: ChangelogPage },
      { path: '/contract', label: 'AI Contract', component: lazyPage(() => import('./pages/AiContractPage').then((m) => ({ default: m.AiContractPage }))) },
      { path: '/landing', label: 'Landing Guidelines', component: lazyPage(() => import('./pages/LandingGuidelinesPage').then((m) => ({ default: m.LandingGuidelinesPage }))) },
      { path: '/application', label: 'Application Guidelines', component: lazyPage(() => import('./pages/ApplicationGuidelinesPage').then((m) => ({ default: m.ApplicationGuidelinesPage }))) },
      { path: '/company/executive-director', label: 'Executive Director', component: lazyPage(() => import('./pages/ExecutiveDirectorBiblePage').then((m) => ({ default: m.ExecutiveDirectorBiblePage }))) },
    ],
  },
];

export const routes: NavEntry[] = navGroups.flatMap((g) => g.entries);

// Suppress unused-locals warnings for direct imports we keep available
// for tooling/tests.
void LogoPage;
void ColorsPage;
void TypographyPage;
void IconographyPage;
void ImageryPage;
void MotionPage;
void ButtonsPage;
void FormsPage;
void CardsPage;
void NavigationPage;
void FeedbackPage;
// New pages (Components, Tokens, Layouts, Accessibility) are loaded
// lazily only — no `void` needed and no static import.